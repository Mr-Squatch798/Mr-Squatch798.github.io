gdjs.StartCode = {};
gdjs.StartCode.localVariables = [];
gdjs.StartCode.idToCallbackMap = new Map();
gdjs.StartCode.GDTitleObjects1= [];
gdjs.StartCode.GDTitleObjects2= [];
gdjs.StartCode.GDMade_9595ByObjects1= [];
gdjs.StartCode.GDMade_9595ByObjects2= [];
gdjs.StartCode.GDNewSprite3Objects1= [];
gdjs.StartCode.GDNewSprite3Objects2= [];
gdjs.StartCode.GDStartObjects1= [];
gdjs.StartCode.GDStartObjects2= [];
gdjs.StartCode.GDControlsObjects1= [];
gdjs.StartCode.GDControlsObjects2= [];
gdjs.StartCode.GDWood_9595SignObjects1= [];
gdjs.StartCode.GDWood_9595SignObjects2= [];
gdjs.StartCode.GDStory_9595SignObjects1= [];
gdjs.StartCode.GDStory_9595SignObjects2= [];
gdjs.StartCode.GDSign_9595TextObjects1= [];
gdjs.StartCode.GDSign_9595TextObjects2= [];
gdjs.StartCode.GDPause_9595menuObjects1= [];
gdjs.StartCode.GDPause_9595menuObjects2= [];
gdjs.StartCode.GDNewSpriteObjects1= [];
gdjs.StartCode.GDNewSpriteObjects2= [];
gdjs.StartCode.GDNewSprite2Objects1= [];
gdjs.StartCode.GDNewSprite2Objects2= [];
gdjs.StartCode.GDScoreObjects1= [];
gdjs.StartCode.GDScoreObjects2= [];


gdjs.StartCode.mapOfGDgdjs_9546StartCode_9546GDControlsObjects1Objects = Hashtable.newFrom({"Controls": gdjs.StartCode.GDControlsObjects1});
gdjs.StartCode.mapOfGDgdjs_9546StartCode_9546GDStartObjects1Objects = Hashtable.newFrom({"Start": gdjs.StartCode.GDStartObjects1});
gdjs.StartCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Controls"), gdjs.StartCode.GDControlsObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.StartCode.mapOfGDgdjs_9546StartCode_9546GDControlsObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Tutorial", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Start"), gdjs.StartCode.GDStartObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.StartCode.mapOfGDgdjs_9546StartCode_9546GDStartObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Level 1", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(0).setNumber(5);
}
{runtimeScene.getGame().getVariables().getFromIndex(7).setNumber(0);
}
}

}


};

gdjs.StartCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.StartCode.GDTitleObjects1.length = 0;
gdjs.StartCode.GDTitleObjects2.length = 0;
gdjs.StartCode.GDMade_9595ByObjects1.length = 0;
gdjs.StartCode.GDMade_9595ByObjects2.length = 0;
gdjs.StartCode.GDNewSprite3Objects1.length = 0;
gdjs.StartCode.GDNewSprite3Objects2.length = 0;
gdjs.StartCode.GDStartObjects1.length = 0;
gdjs.StartCode.GDStartObjects2.length = 0;
gdjs.StartCode.GDControlsObjects1.length = 0;
gdjs.StartCode.GDControlsObjects2.length = 0;
gdjs.StartCode.GDWood_9595SignObjects1.length = 0;
gdjs.StartCode.GDWood_9595SignObjects2.length = 0;
gdjs.StartCode.GDStory_9595SignObjects1.length = 0;
gdjs.StartCode.GDStory_9595SignObjects2.length = 0;
gdjs.StartCode.GDSign_9595TextObjects1.length = 0;
gdjs.StartCode.GDSign_9595TextObjects2.length = 0;
gdjs.StartCode.GDPause_9595menuObjects1.length = 0;
gdjs.StartCode.GDPause_9595menuObjects2.length = 0;
gdjs.StartCode.GDNewSpriteObjects1.length = 0;
gdjs.StartCode.GDNewSpriteObjects2.length = 0;
gdjs.StartCode.GDNewSprite2Objects1.length = 0;
gdjs.StartCode.GDNewSprite2Objects2.length = 0;
gdjs.StartCode.GDScoreObjects1.length = 0;
gdjs.StartCode.GDScoreObjects2.length = 0;

gdjs.StartCode.eventsList0(runtimeScene);
gdjs.StartCode.GDTitleObjects1.length = 0;
gdjs.StartCode.GDTitleObjects2.length = 0;
gdjs.StartCode.GDMade_9595ByObjects1.length = 0;
gdjs.StartCode.GDMade_9595ByObjects2.length = 0;
gdjs.StartCode.GDNewSprite3Objects1.length = 0;
gdjs.StartCode.GDNewSprite3Objects2.length = 0;
gdjs.StartCode.GDStartObjects1.length = 0;
gdjs.StartCode.GDStartObjects2.length = 0;
gdjs.StartCode.GDControlsObjects1.length = 0;
gdjs.StartCode.GDControlsObjects2.length = 0;
gdjs.StartCode.GDWood_9595SignObjects1.length = 0;
gdjs.StartCode.GDWood_9595SignObjects2.length = 0;
gdjs.StartCode.GDStory_9595SignObjects1.length = 0;
gdjs.StartCode.GDStory_9595SignObjects2.length = 0;
gdjs.StartCode.GDSign_9595TextObjects1.length = 0;
gdjs.StartCode.GDSign_9595TextObjects2.length = 0;
gdjs.StartCode.GDPause_9595menuObjects1.length = 0;
gdjs.StartCode.GDPause_9595menuObjects2.length = 0;
gdjs.StartCode.GDNewSpriteObjects1.length = 0;
gdjs.StartCode.GDNewSpriteObjects2.length = 0;
gdjs.StartCode.GDNewSprite2Objects1.length = 0;
gdjs.StartCode.GDNewSprite2Objects2.length = 0;
gdjs.StartCode.GDScoreObjects1.length = 0;
gdjs.StartCode.GDScoreObjects2.length = 0;


return;

}

gdjs['StartCode'] = gdjs.StartCode;
