var nationalDays = require("./nationalDays.js");

module.exports = {

    today: function(flag) {
        if (flag) console.log('flag!',flag);
        var date = this.todaysDate().split('/');
        var mm = date[0];
        var dd = date[1];
        var yyyy = date[2];
        var _days = nationalDays[mm][dd];

        return flag == '-s' ? _days[0] : _days;
    },

    todaysDate: function() {
        var today = new Date();
        var dd = today.getDate();
        var mm = today.getMonth() + 1; // January is 0
        var yyyy = today.getFullYear();

        if (dd < 10){
            dd='0'+dd;
        }
        if (mm < 10){
            mm='0'+mm;
        }

        var today = mm+'/'+dd+'/'+yyyy;

        return today;
    }

}
