var WebR = function(options) {};
WebR.prototype.init = function() {};
WebR.prototype.read = function() {};
WebR.prototype.evalR = function(code, options) {};
WebR.prototype.eval = function(code, options) {};
WebR.prototype.Shelter = function() {};
WebR.prototype.globalEnv = {};

var Shelter = function() {};
Shelter.prototype.init = function() {};
Shelter.prototype.captureR = function(code, options) {};
Shelter.prototype.purge = function() {};

var CaptureResult = function() {};
CaptureResult.prototype.output = [];
CaptureResult.prototype.images = [];
CaptureResult.prototype.result = {};

var REnvironment = function() {};
REnvironment.prototype.bind = function(name, value) {};
REnvironment.prototype.get = function(name) {};

var RObject = function() {};
RObject.prototype.destroy = function() {};
RObject.prototype.toJs = function() {};
RObject.prototype.toD3 = function() {};
RObject.prototype.then = function(callback) {};
RObject.prototype.catch = function(callback) {};
