var app=angular.module("myapp",[]);

app.controller(
    "maincontroller",function ($scope){
      $scope.studentname="denny hoe";
    }
);
app.controller("mycontroller",function($scope){
    $scope.message="puthenvelikkara hoe";
});
app.controller(
"parentcontroller",function($scope){
 $scope.email="dennyhoe9@gmail.com";
  $scope.number="234565432";
});
app.controller(
"childcontroller",function($scope) {
    }
);
app.controller(
    "lifecyclecontroller",function($scope) {console.log("life")}
);