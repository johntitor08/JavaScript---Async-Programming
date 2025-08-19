const myObject = {

    object1 : function() {
        console.log(this);
        // this : myObject
    },

    object2 : () => {
        console.log(this);
        // this - Window (ARROW FUNCTION)
    },

    object3 : function() {
        console.log(this);
        // this - Window
    }.bind(this)

    // this - Window

};

myObject.object1();
myObject.object2();
myObject.object3();