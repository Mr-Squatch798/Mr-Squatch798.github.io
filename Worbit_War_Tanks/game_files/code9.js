gdjs.Pause_32menuCode = {};
gdjs.Pause_32menuCode.localVariables = [];
gdjs.Pause_32menuCode.idToCallbackMap = new Map();
gdjs.Pause_32menuCode.GDPasue_9595textObjects1= [];
gdjs.Pause_32menuCode.GDPasue_9595textObjects2= [];
gdjs.Pause_32menuCode.GDBlack_9595BoxObjects1= [];
gdjs.Pause_32menuCode.GDBlack_9595BoxObjects2= [];
gdjs.Pause_32menuCode.GDWhite_9595BoxObjects1= [];
gdjs.Pause_32menuCode.GDWhite_9595BoxObjects2= [];
gdjs.Pause_32menuCode.GDPasue_9595text2Objects1= [];
gdjs.Pause_32menuCode.GDPasue_9595text2Objects2= [];
gdjs.Pause_32menuCode.GDPasue_9595text3Objects1= [];
gdjs.Pause_32menuCode.GDPasue_9595text3Objects2= [];
gdjs.Pause_32menuCode.GDWood_9595SignObjects1= [];
gdjs.Pause_32menuCode.GDWood_9595SignObjects2= [];
gdjs.Pause_32menuCode.GDStory_9595SignObjects1= [];
gdjs.Pause_32menuCode.GDStory_9595SignObjects2= [];
gdjs.Pause_32menuCode.GDSign_9595TextObjects1= [];
gdjs.Pause_32menuCode.GDSign_9595TextObjects2= [];
gdjs.Pause_32menuCode.GDPause_9595menuObjects1= [];
gdjs.Pause_32menuCode.GDPause_9595menuObjects2= [];
gdjs.Pause_32menuCode.GDNewSpriteObjects1= [];
gdjs.Pause_32menuCode.GDNewSpriteObjects2= [];
gdjs.Pause_32menuCode.GDNewSprite2Objects1= [];
gdjs.Pause_32menuCode.GDNewSprite2Objects2= [];
gdjs.Pause_32menuCode.GDScoreObjects1= [];
gdjs.Pause_32menuCode.GDScoreObjects2= [];


gdjs.Pause_32menuCode.mapOfGDgdjs_9546Pause_959532menuCode_9546GDPasue_95959595textObjects1Objects = Hashtable.newFrom({"Pasue_text": gdjs.Pause_32menuCode.GDPasue_9595textObjects1});
gdjs.Pause_32menuCode.mapOfGDgdjs_9546Pause_959532menuCode_9546GDPasue_95959595text2Objects1Objects = Hashtable.newFrom({"Pasue_text2": gdjs.Pause_32menuCode.GDPasue_9595text2Objects1});
gdjs.Pause_32menuCode.mapOfGDgdjs_9546Pause_959532menuCode_9546GDPasue_95959595text3Objects1Objects = Hashtable.newFrom({"Pasue_text3": gdjs.Pause_32menuCode.GDPasue_9595text3Objects1});
gdjs.Pause_32menuCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Pasue_text"), gdjs.Pause_32menuCode.GDPasue_9595textObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Pause_32menuCode.mapOfGDgdjs_9546Pause_959532menuCode_9546GDPasue_95959595textObjects1Objects, runtimeScene, true, false, true);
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

gdjs.copyArray(runtimeScene.getObjects("Pasue_text2"), gdjs.Pause_32menuCode.GDPasue_9595text2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Pause_32menuCode.mapOfGDgdjs_9546Pause_959532menuCode_9546GDPasue_95959595text2Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.popScene(runtimeScene);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Pasue_text3"), gdjs.Pause_32menuCode.GDPasue_9595text3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Pause_32menuCode.mapOfGDgdjs_9546Pause_959532menuCode_9546GDPasue_95959595text3Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Start", false);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.Pause_32menuCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Pause_32menuCode.GDPasue_9595textObjects1.length = 0;
gdjs.Pause_32menuCode.GDPasue_9595textObjects2.length = 0;
gdjs.Pause_32menuCode.GDBlack_9595BoxObjects1.length = 0;
gdjs.Pause_32menuCode.GDBlack_9595BoxObjects2.length = 0;
gdjs.Pause_32menuCode.GDWhite_9595BoxObjects1.length = 0;
gdjs.Pause_32menuCode.GDWhite_9595BoxObjects2.length = 0;
gdjs.Pause_32menuCode.GDPasue_9595text2Objects1.length = 0;
gdjs.Pause_32menuCode.GDPasue_9595text2Objects2.length = 0;
gdjs.Pause_32menuCode.GDPasue_9595text3Objects1.length = 0;
gdjs.Pause_32menuCode.GDPasue_9595text3Objects2.length = 0;
gdjs.Pause_32menuCode.GDWood_9595SignObjects1.length = 0;
gdjs.Pause_32menuCode.GDWood_9595SignObjects2.length = 0;
gdjs.Pause_32menuCode.GDStory_9595SignObjects1.length = 0;
gdjs.Pause_32menuCode.GDStory_9595SignObjects2.length = 0;
gdjs.Pause_32menuCode.GDSign_9595TextObjects1.length = 0;
gdjs.Pause_32menuCode.GDSign_9595TextObjects2.length = 0;
gdjs.Pause_32menuCode.GDPause_9595menuObjects1.length = 0;
gdjs.Pause_32menuCode.GDPause_9595menuObjects2.length = 0;
gdjs.Pause_32menuCode.GDNewSpriteObjects1.length = 0;
gdjs.Pause_32menuCode.GDNewSpriteObjects2.length = 0;
gdjs.Pause_32menuCode.GDNewSprite2Objects1.length = 0;
gdjs.Pause_32menuCode.GDNewSprite2Objects2.length = 0;
gdjs.Pause_32menuCode.GDScoreObjects1.length = 0;
gdjs.Pause_32menuCode.GDScoreObjects2.length = 0;

gdjs.Pause_32menuCode.eventsList0(runtimeScene);
gdjs.Pause_32menuCode.GDPasue_9595textObjects1.length = 0;
gdjs.Pause_32menuCode.GDPasue_9595textObjects2.length = 0;
gdjs.Pause_32menuCode.GDBlack_9595BoxObjects1.length = 0;
gdjs.Pause_32menuCode.GDBlack_9595BoxObjects2.length = 0;
gdjs.Pause_32menuCode.GDWhite_9595BoxObjects1.length = 0;
gdjs.Pause_32menuCode.GDWhite_9595BoxObjects2.length = 0;
gdjs.Pause_32menuCode.GDPasue_9595text2Objects1.length = 0;
gdjs.Pause_32menuCode.GDPasue_9595text2Objects2.length = 0;
gdjs.Pause_32menuCode.GDPasue_9595text3Objects1.length = 0;
gdjs.Pause_32menuCode.GDPasue_9595text3Objects2.length = 0;
gdjs.Pause_32menuCode.GDWood_9595SignObjects1.length = 0;
gdjs.Pause_32menuCode.GDWood_9595SignObjects2.length = 0;
gdjs.Pause_32menuCode.GDStory_9595SignObjects1.length = 0;
gdjs.Pause_32menuCode.GDStory_9595SignObjects2.length = 0;
gdjs.Pause_32menuCode.GDSign_9595TextObjects1.length = 0;
gdjs.Pause_32menuCode.GDSign_9595TextObjects2.length = 0;
gdjs.Pause_32menuCode.GDPause_9595menuObjects1.length = 0;
gdjs.Pause_32menuCode.GDPause_9595menuObjects2.length = 0;
gdjs.Pause_32menuCode.GDNewSpriteObjects1.length = 0;
gdjs.Pause_32menuCode.GDNewSpriteObjects2.length = 0;
gdjs.Pause_32menuCode.GDNewSprite2Objects1.length = 0;
gdjs.Pause_32menuCode.GDNewSprite2Objects2.length = 0;
gdjs.Pause_32menuCode.GDScoreObjects1.length = 0;
gdjs.Pause_32menuCode.GDScoreObjects2.length = 0;


return;

}

gdjs['Pause_32menuCode'] = gdjs.Pause_32menuCode;
