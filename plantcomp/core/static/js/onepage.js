var EVAN_URL = 'https://evan.ugent.be/api/v1/events/plantcomp2022/';


var getMoment = function (dt, tz) {
  return moment(dt).tz(tz || 'Europe/Brussels');
};


window.twttr = (function (d, s, id) {
  var js;
  var fjs = d.getElementsByTagName(s)[0];
  var t = window.twttr || {};

  if (d.getElementById(id)) return t;
  js = d.createElement(s);
  js.id = id;
  js.src = 'https://platform.twitter.com/widgets.js';
  fjs.parentNode.insertBefore(js, fjs);

  t._e = [];
  t.ready = function (f) {
    t._e.push(f);
  };

  return t;
}(document, 'script', 'twitter-wjs'));


var Store = new Vuex.Store({
  state: {
    event: null,
    contents: null
  },
  mutations: {
    getContents: function (state) {
      var self = this;
      axios.get(EVAN_URL + 'contents/').then(function (res) {
        state.contents = {};
        res.data.forEach(function (obj) {
          state.contents[obj.key] = obj;
        });
        setTimeout(function () {
          self.commit('getContents');
        }, 45000);
      });
    },
    getEvent: function (state) {
      var self = this;
      axios.get(EVAN_URL).then(function (res) {
        res.data.registrationEarlyDeadline = moment(res.data.registration_early_deadline);
        try {
          res.data.abstractSubmissionDeadline = moment(res.data.custom_data.abstracts.submission_deadline);
        } catch (e) {
          res.data.abstractSubmissionDeadline = null;
        }
        res.data.sessions.map(function (obj) {
          obj.startAt = getMoment(obj.start_at);
          obj.files.map(function (f) {
            f.name = f.url.split('/').pop();
            return f;
          });
          return obj;
        });
        state.event = res.data;

        Quasar.plugins.Loading.hide();

        setTimeout(function () {
          self.commit('getEvent');
        }, 60000);
      });
    }
  }
});

var IndexView = {
  template: '#v-index',
  computed: _.extend(
    Vuex.mapState(['event']), {
    dates: function () {
      if (!this.event.custom_data.dates || !this.event.custom_data.dates.length) return [];

      return this.event.custom_data.dates.map(function (d) {
        d.startDate = getMoment(d.start_date);
        if (d.format == 'range' && d.end_date) {
          d.formatted = d.startDate.format('MMM D') + '-' + getMoment(d.end_date).format('D, Y');
        } else {
          d.formatted = d.startDate.format({
            'date': 'MMM D, Y',
            'month': 'MMM Y'
          }[d.format] || 'MMMM Y');
        }
        d.isPast = moment().isAfter(d.end_date) || moment().isAfter(d.start_date);
        return d;
      }).sort(function (a, b) {
        return a.startDate.diff(b.startDate);
      });
    }
  }),
  methods: {
    loadTwitter: function () {
      if (window.twttr && window.twttr.widgets) {
        window.twttr.widgets.load();
      } else {
        var self = this;
        setTimeout(function () { self.loadTwitter() }, 25);
        return;
      }
    }
  },
  mounted: function () {
    var lt = this.loadTwitter;
    this.$nextTick(function () {
      lt();
    });
  }
};

var AbstractsView = {
  template: '#v-abstracts',
  computed: Vuex.mapState(['event', 'contents'])
};

var FrontiersView = {
  template: '#v-frontiers',
  computed: Vuex.mapState(['event', 'contents'])
};

var OrganisersView = {
  template: '#v-organisers',
  computed: Vuex.mapState(['event', 'contents'])
};

var PhotosView = {
  template: '#v-photos',
  computed: Vuex.mapState(['event', 'contents'])
};

var ProgramView = {
  template: '#v-program',
  computed: _.extend(
    Vuex.mapState(['event', 'contents']), {
    program: function () {
      if (!this.event) return null;
      return _.groupBy(this.event.sessions.map(function (obj) {
        obj.day = obj.startAt.format('dddd, MMM D');
        return obj;
      }), 'day');
    }
  })
};

var ProgramSpeakersView = {
  template: '#v-program-speakers',
  computed: _.extend(
    Vuex.mapState(['event', 'contents']), {
    keynotes: function () {
      if (!this.event || !this.event.sessions.length) return [];

      return this.event.sessions.filter(function (obj) {
        return obj.track == 16;
      });
    }
  })
};

var ProgramWorkshopsView = {
  template: '#v-program-workshops',
  computed: _.extend(
    Vuex.mapState(['event', 'contents']), {
    workshops: function () {
      if (!this.event || !this.event.sessions.length) return [];

      return this.event.sessions.filter(function (obj) {
        return obj.track == 17;
      });
    }
  })
};

var RegistrationView = {
  template: '#v-registration',
  computed: _.extend(
    Vuex.mapState(['event', 'contents']), {
    fees: function () {
      if (!this.event) return {};
      var fees = _.groupBy(this.event.fees, 'type');
      _.each(fees, function (value, key, data) {
        data[key] = _.groupBy(value, 'is_early');
      });
      return fees;
    },
    earlyFeesExist: function () {
      if (!this.event) return false;
      return _.where(this.event.fees, {is_early: true}).length > 0;
    }
  })
};

var VenueView = {
  template: '#v-venue',
  computed: _.extend(
    Vuex.mapState(['event', 'contents']), {
    venue: function () {
      if (!this.event) return null;
      return _.findWhere(this.event.venues, {is_main: true});
    }
  })
};

var VenueAccommodationView = {
  template: '#v-venue-accommodation',
  computed: Vuex.mapState(['contents'])
};

var VenueTransportationView = {
  template: '#v-venue-transportation',
  computed: Vuex.mapState(['contents'])
};

var Router = new VueRouter({
  routes: [
    {
      name: 'index',
      path: '/',
      pathToRegexpOptions: {strict: true},
      component: IndexView
    },
    {
      name: 'abstracts',
      path: '/abstract-submission/',
      pathToRegexpOptions: {strict: true},
      component: AbstractsView
    },
    {
      name: 'frontiers',
      path: '/frontiers/',
      pathToRegexpOptions: {strict: true},
      component: FrontiersView
    },
    {
      name: 'organisers',
      path: '/organisers/',
      pathToRegexpOptions: {strict: true},
      component: OrganisersView
    },
    {
      name: 'photos',
      path: '/photos/',
      pathToRegexpOptions: {strict: true},
      component: PhotosView
    },
    {
      name: 'program',
      path: '/program/',
      pathToRegexpOptions: {strict: true},
      component: ProgramView
    },
    {
      name: 'program-speakers',
      path: '/speakers/',
      pathToRegexpOptions: {strict: true},
      component: ProgramSpeakersView
    },
    {
      name: 'program-workshops',
      path: '/workshops/',
      pathToRegexpOptions: {strict: true},
      component: ProgramWorkshopsView
    },
    {
      name: 'registration',
      path: '/registration/',
      pathToRegexpOptions: {strict: true},
      component: RegistrationView
    },
    {
      name: 'venue',
      path: '/venue/',
      pathToRegexpOptions: {strict: true},
      component: VenueView
    },
    {
      name: 'venue-accommodation',
      path: '/accommodation/',
      pathToRegexpOptions: {strict: true},
      component: VenueAccommodationView
    },
    {
      name: 'venue-transportation',
      path: '/transportation/',
      pathToRegexpOptions: {strict: true},
      component: VenueTransportationView
    }
  ]
});

new Vue({
  el: '#vue',
  store: Store,
  router: Router,
  data: function () {
    return {
      visibleDrawer: true,
    }
  },
  computed: _.extend(
    Vuex.mapState(['event']), {
    event_dates: function () {
      return moment(this.event.start_date).format('MMM D') + '-' + moment(this.event.end_date).format('D, Y');
    },
    sponsors: function () {
      if (!this.event) return [];
      return this.event.sponsors.map(function (obj) {
        obj.logo = (obj.files.length) ? obj.files[0].url : null;
        return obj;
      });
    }
  }),
  created: function () {
    this.$store.commit('getEvent');
    this.$store.commit('getContents');
    this.$q.loading.show({
      delay: 1000
    });
  }
});
