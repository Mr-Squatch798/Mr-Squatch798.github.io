gdjs.TutorialCode = {};
gdjs.TutorialCode.localVariables = [];
gdjs.TutorialCode.idToCallbackMap = new Map();
gdjs.TutorialCode.GDControlsObjects1= [];
gdjs.TutorialCode.GDControlsObjects2= [];
gdjs.TutorialCode.GDControls3Objects1= [];
gdjs.TutorialCode.GDControls3Objects2= [];
gdjs.TutorialCode.GDExit_9595txtObjects1= [];
gdjs.TutorialCode.GDExit_9595txtObjects2= [];
gdjs.TutorialCode.GDWood_9595SignObjects1= [];
gdjs.TutorialCode.GDWood_9595SignObjects2= [];
gdjs.TutorialCode.GDStory_9595SignObjects1= [];
gdjs.TutorialCode.GDStory_9595SignObjects2= [];
gdjs.TutorialCode.GDSign_9595TextObjects1= [];
gdjs.TutorialCode.GDSign_9595TextObjects2= [];
gdjs.TutorialCode.GDPause_9595menuObjects1= [];
gdjs.TutorialCode.GDPause_9595menuObjects2= [];
gdjs.TutorialCode.GDNewSpriteObjects1= [];
gdjs.TutorialCode.GDNewSpriteObjects2= [];
gdjs.TutorialCode.GDNewSprite2Objects1= [];
gdjs.TutorialCode.GDNewSprite2Objects2= [];
gdjs.TutorialCode.GDScoreObjects1= [];
gdjs.TutorialCode.GDScoreObjects2= [];


gdjs.TutorialCode.mapOfGDgdjs_9546TutorialCode_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs.TutorialCode.GDNewSpriteObjects1});
gdjs.TutorialCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.TutorialCode.GDNewSpriteObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.TutorialCode.mapOfGDgdjs_9546TutorialCode_9546GDNewSpriteObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Start", false);
}
}

}


};

gdjs.TutorialCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.TutorialCode.GDControlsObjects1.length = 0;
gdjs.TutorialCode.GDControlsObjects2.length = 0;
gdjs.TutorialCode.GDControls3Objects1.length = 0;
gdjs.TutorialCode.GDControls3Objects2.length = 0;
gdjs.TutorialCode.GDExit_9595txtObjects1.length = 0;
gdjs.TutorialCode.GDExit_9595txtObjects2.length = 0;
gdjs.TutorialCode.GDWood_9595SignObjects1.length = 0;
gdjs.TutorialCode.GDWood_9595SignObjects2.length = 0;
gdjs.TutorialCode.GDStory_9595SignObjects1.length = 0;
gdjs.TutorialCode.GDStory_9595SignObjects2.length = 0;
gdjs.TutorialCode.GDSign_9595TextObjects1.length = 0;
gdjs.TutorialCode.GDSign_9595TextObjects2.length = 0;
gdjs.TutorialCode.GDPause_9595menuObjects1.length = 0;
gdjs.TutorialCode.GDPause_9595menuObjects2.length = 0;
gdjs.TutorialCode.GDNewSpriteObjects1.length = 0;
gdjs.TutorialCode.GDNewSpriteObjects2.length = 0;
gdjs.TutorialCode.GDNewSprite2Objects1.length = 0;
gdjs.TutorialCode.GDNewSprite2Objects2.length = 0;
gdjs.TutorialCode.GDScoreObjects1.length = 0;
gdjs.TutorialCode.GDScoreObjects2.length = 0;

gdjs.TutorialCode.eventsList0(runtimeScene);
gdjs.TutorialCode.GDControlsObjects1.length = 0;
gdjs.TutorialCode.GDControlsObjects2.length = 0;
gdjs.TutorialCode.GDControls3Objects1.length = 0;
gdjs.TutorialCode.GDControls3Objects2.length = 0;
gdjs.TutorialCode.GDExit_9595txtObjects1.length = 0;
gdjs.TutorialCode.GDExit_9595txtObjects2.length = 0;
gdjs.TutorialCode.GDWood_9595SignObjects1.length = 0;
gdjs.TutorialCode.GDWood_9595SignObjects2.length = 0;
gdjs.TutorialCode.GDStory_9595SignObjects1.length = 0;
gdjs.TutorialCode.GDStory_9595SignObjects2.length = 0;
gdjs.TutorialCode.GDSign_9595TextObjects1.length = 0;
gdjs.TutorialCode.GDSign_9595TextObjects2.length = 0;
gdjs.TutorialCode.GDPause_9595menuObjects1.length = 0;
gdjs.TutorialCode.GDPause_9595menuObjects2.length = 0;
gdjs.TutorialCode.GDNewSpriteObjects1.length = 0;
gdjs.TutorialCode.GDNewSpriteObjects2.length = 0;
gdjs.TutorialCode.GDNewSprite2Objects1.length = 0;
gdjs.TutorialCode.GDNewSprite2Objects2.length = 0;
gdjs.TutorialCode.GDScoreObjects1.length = 0;
gdjs.TutorialCode.GDScoreObjects2.length = 0;


return;

}

gdjs['TutorialCode'] = gdjs.TutorialCode;
