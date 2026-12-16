gdjs.Shop_321Code = {};
gdjs.Shop_321Code.localVariables = [];
gdjs.Shop_321Code.idToCallbackMap = new Map();
gdjs.Shop_321Code.GDItem_9595Description_9595Objects1= [];
gdjs.Shop_321Code.GDItem_9595Description_9595Objects2= [];
gdjs.Shop_321Code.GDItem_9595Description_9595Objects3= [];
gdjs.Shop_321Code.GDItem_9595Description_9595Objects4= [];
gdjs.Shop_321Code.GDCoolDown_9595DecreseObjects1= [];
gdjs.Shop_321Code.GDCoolDown_9595DecreseObjects2= [];
gdjs.Shop_321Code.GDCoolDown_9595DecreseObjects3= [];
gdjs.Shop_321Code.GDCoolDown_9595DecreseObjects4= [];
gdjs.Shop_321Code.GDDefense_9595BoostObjects1= [];
gdjs.Shop_321Code.GDDefense_9595BoostObjects2= [];
gdjs.Shop_321Code.GDDefense_9595BoostObjects3= [];
gdjs.Shop_321Code.GDDefense_9595BoostObjects4= [];
gdjs.Shop_321Code.GDDamadge_9595BoostObjects1= [];
gdjs.Shop_321Code.GDDamadge_9595BoostObjects2= [];
gdjs.Shop_321Code.GDDamadge_9595BoostObjects3= [];
gdjs.Shop_321Code.GDDamadge_9595BoostObjects4= [];
gdjs.Shop_321Code.GDSpeed_9595BoostObjects1= [];
gdjs.Shop_321Code.GDSpeed_9595BoostObjects2= [];
gdjs.Shop_321Code.GDSpeed_9595BoostObjects3= [];
gdjs.Shop_321Code.GDSpeed_9595BoostObjects4= [];
gdjs.Shop_321Code.GDBlack_9595BoxObjects1= [];
gdjs.Shop_321Code.GDBlack_9595BoxObjects2= [];
gdjs.Shop_321Code.GDBlack_9595BoxObjects3= [];
gdjs.Shop_321Code.GDBlack_9595BoxObjects4= [];
gdjs.Shop_321Code.GDWhite_9595BoxObjects1= [];
gdjs.Shop_321Code.GDWhite_9595BoxObjects2= [];
gdjs.Shop_321Code.GDWhite_9595BoxObjects3= [];
gdjs.Shop_321Code.GDWhite_9595BoxObjects4= [];
gdjs.Shop_321Code.GDExitObjects1= [];
gdjs.Shop_321Code.GDExitObjects2= [];
gdjs.Shop_321Code.GDExitObjects3= [];
gdjs.Shop_321Code.GDExitObjects4= [];
gdjs.Shop_321Code.GDBuyObjects1= [];
gdjs.Shop_321Code.GDBuyObjects2= [];
gdjs.Shop_321Code.GDBuyObjects3= [];
gdjs.Shop_321Code.GDBuyObjects4= [];
gdjs.Shop_321Code.GDExit2Objects1= [];
gdjs.Shop_321Code.GDExit2Objects2= [];
gdjs.Shop_321Code.GDExit2Objects3= [];
gdjs.Shop_321Code.GDExit2Objects4= [];
gdjs.Shop_321Code.GDWood_9595SignObjects1= [];
gdjs.Shop_321Code.GDWood_9595SignObjects2= [];
gdjs.Shop_321Code.GDWood_9595SignObjects3= [];
gdjs.Shop_321Code.GDWood_9595SignObjects4= [];
gdjs.Shop_321Code.GDStory_9595SignObjects1= [];
gdjs.Shop_321Code.GDStory_9595SignObjects2= [];
gdjs.Shop_321Code.GDStory_9595SignObjects3= [];
gdjs.Shop_321Code.GDStory_9595SignObjects4= [];
gdjs.Shop_321Code.GDSign_9595TextObjects1= [];
gdjs.Shop_321Code.GDSign_9595TextObjects2= [];
gdjs.Shop_321Code.GDSign_9595TextObjects3= [];
gdjs.Shop_321Code.GDSign_9595TextObjects4= [];
gdjs.Shop_321Code.GDPause_9595menuObjects1= [];
gdjs.Shop_321Code.GDPause_9595menuObjects2= [];
gdjs.Shop_321Code.GDPause_9595menuObjects3= [];
gdjs.Shop_321Code.GDPause_9595menuObjects4= [];
gdjs.Shop_321Code.GDNewSpriteObjects1= [];
gdjs.Shop_321Code.GDNewSpriteObjects2= [];
gdjs.Shop_321Code.GDNewSpriteObjects3= [];
gdjs.Shop_321Code.GDNewSpriteObjects4= [];
gdjs.Shop_321Code.GDNewSprite2Objects1= [];
gdjs.Shop_321Code.GDNewSprite2Objects2= [];
gdjs.Shop_321Code.GDNewSprite2Objects3= [];
gdjs.Shop_321Code.GDNewSprite2Objects4= [];
gdjs.Shop_321Code.GDScoreObjects1= [];
gdjs.Shop_321Code.GDScoreObjects2= [];
gdjs.Shop_321Code.GDScoreObjects3= [];
gdjs.Shop_321Code.GDScoreObjects4= [];


gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDCoolDown_95959595DecreseObjects2Objects = Hashtable.newFrom({"CoolDown_Decrese": gdjs.Shop_321Code.GDCoolDown_9595DecreseObjects2});
gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDItem_95959595Description_95959595Objects2Objects = Hashtable.newFrom({"Item_Description_": gdjs.Shop_321Code.GDItem_9595Description_9595Objects2});
gdjs.Shop_321Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "scrollText") >= gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().get("textScrollSpeed"));
if (isConditionTrue_0) {
{gdjs.dialogueTree.scrollClippedText();
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "scrollText");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "e");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.hasClippedScrollingCompleted();
}
if (isConditionTrue_0) {
{gdjs.dialogueTree.goToNextDialogueLine();
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "e");
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(8).setNumber(0.01);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.input.isKeyPressed(runtimeScene, "e"));
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(8).setNumber(0.05);
}
}

}


};gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDDefense_95959595BoostObjects2Objects = Hashtable.newFrom({"Defense_Boost": gdjs.Shop_321Code.GDDefense_9595BoostObjects2});
gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDDamadge_95959595BoostObjects2Objects = Hashtable.newFrom({"Damadge_Boost": gdjs.Shop_321Code.GDDamadge_9595BoostObjects2});
gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDSpeed_95959595BoostObjects1Objects = Hashtable.newFrom({"Speed_Boost": gdjs.Shop_321Code.GDSpeed_9595BoostObjects1});
gdjs.Shop_321Code.eventsList1 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("CoolDown_Decrese"), gdjs.Shop_321Code.GDCoolDown_9595DecreseObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDCoolDown_95959595DecreseObjects2Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.dialogueTree.isRunning());
}
}
if (isConditionTrue_0) {
gdjs.Shop_321Code.GDItem_9595Description_9595Objects2.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDItem_95959595Description_95959595Objects2Objects, 297, 326, "");
}
{for(var i = 0, len = gdjs.Shop_321Code.GDItem_9595Description_9595Objects2.length ;i < len;++i) {
    gdjs.Shop_321Code.GDItem_9595Description_9595Objects2[i].getBehavior("Scale").setScaleX(0.3);
}
}
{for(var i = 0, len = gdjs.Shop_321Code.GDItem_9595Description_9595Objects2.length ;i < len;++i) {
    gdjs.Shop_321Code.GDItem_9595Description_9595Objects2[i].getBehavior("Scale").setScaleY(0.9);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "scrollText");
}
{gdjs.dialogueTree.startFrom("Cool Down");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.isDialogueLineType("text");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Item_Description_"), gdjs.Shop_321Code.GDItem_9595Description_9595Objects2);
{for(var i = 0, len = gdjs.Shop_321Code.GDItem_9595Description_9595Objects2.length ;i < len;++i) {
    gdjs.Shop_321Code.GDItem_9595Description_9595Objects2[i].getBehavior("Text").setText(gdjs.dialogueTree.getClippedLineText());
}
}

{ //Subevents
gdjs.Shop_321Code.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Defense_Boost"), gdjs.Shop_321Code.GDDefense_9595BoostObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDDefense_95959595BoostObjects2Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.dialogueTree.isRunning());
}
}
if (isConditionTrue_0) {
{gdjs.dialogueTree.startFrom("Defense");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "scrollText");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Damadge_Boost"), gdjs.Shop_321Code.GDDamadge_9595BoostObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDDamadge_95959595BoostObjects2Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.dialogueTree.isRunning());
}
}
if (isConditionTrue_0) {
{gdjs.dialogueTree.startFrom("Damage");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "scrollText");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Speed_Boost"), gdjs.Shop_321Code.GDSpeed_9595BoostObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDSpeed_95959595BoostObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.dialogueTree.isRunning());
}
}
if (isConditionTrue_0) {
{gdjs.dialogueTree.startFrom("Speed");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "scrollText");
}
}

}


};gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDDamadge_95959595BoostObjects2Objects = Hashtable.newFrom({"Damadge_Boost": gdjs.Shop_321Code.GDDamadge_9595BoostObjects2});
gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDItem_95959595Description_95959595Objects2Objects = Hashtable.newFrom({"Item_Description_": gdjs.Shop_321Code.GDItem_9595Description_9595Objects2});
gdjs.Shop_321Code.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "scrollText") >= gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().get("textScrollSpeed"));
if (isConditionTrue_0) {
{gdjs.dialogueTree.scrollClippedText();
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "scrollText");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "e");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.hasClippedScrollingCompleted();
}
if (isConditionTrue_0) {
{gdjs.dialogueTree.goToNextDialogueLine();
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "e");
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(8).setNumber(0.01);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.input.isKeyPressed(runtimeScene, "e"));
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(8).setNumber(0.05);
}
}

}


};gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDDefense_95959595BoostObjects2Objects = Hashtable.newFrom({"Defense_Boost": gdjs.Shop_321Code.GDDefense_9595BoostObjects2});
gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDCoolDown_95959595DecreseObjects2Objects = Hashtable.newFrom({"CoolDown_Decrese": gdjs.Shop_321Code.GDCoolDown_9595DecreseObjects2});
gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDSpeed_95959595BoostObjects1Objects = Hashtable.newFrom({"Speed_Boost": gdjs.Shop_321Code.GDSpeed_9595BoostObjects1});
gdjs.Shop_321Code.eventsList3 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Damadge_Boost"), gdjs.Shop_321Code.GDDamadge_9595BoostObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDDamadge_95959595BoostObjects2Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.dialogueTree.isRunning());
}
}
if (isConditionTrue_0) {
gdjs.Shop_321Code.GDItem_9595Description_9595Objects2.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDItem_95959595Description_95959595Objects2Objects, 297, 326, "");
}
{for(var i = 0, len = gdjs.Shop_321Code.GDItem_9595Description_9595Objects2.length ;i < len;++i) {
    gdjs.Shop_321Code.GDItem_9595Description_9595Objects2[i].getBehavior("Scale").setScaleX(0.3);
}
}
{for(var i = 0, len = gdjs.Shop_321Code.GDItem_9595Description_9595Objects2.length ;i < len;++i) {
    gdjs.Shop_321Code.GDItem_9595Description_9595Objects2[i].getBehavior("Scale").setScaleY(0.9);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "scrollText");
}
{gdjs.dialogueTree.startFrom("Damadge");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.isDialogueLineType("text");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Item_Description_"), gdjs.Shop_321Code.GDItem_9595Description_9595Objects2);
{for(var i = 0, len = gdjs.Shop_321Code.GDItem_9595Description_9595Objects2.length ;i < len;++i) {
    gdjs.Shop_321Code.GDItem_9595Description_9595Objects2[i].getBehavior("Text").setText(gdjs.dialogueTree.getClippedLineText());
}
}

{ //Subevents
gdjs.Shop_321Code.eventsList2(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Defense_Boost"), gdjs.Shop_321Code.GDDefense_9595BoostObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDDefense_95959595BoostObjects2Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.dialogueTree.isRunning());
}
}
if (isConditionTrue_0) {
{gdjs.dialogueTree.startFrom("Defense");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "scrollText");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("CoolDown_Decrese"), gdjs.Shop_321Code.GDCoolDown_9595DecreseObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDCoolDown_95959595DecreseObjects2Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.dialogueTree.isRunning());
}
}
if (isConditionTrue_0) {
{gdjs.dialogueTree.startFrom("CoolDown");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "scrollText");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Speed_Boost"), gdjs.Shop_321Code.GDSpeed_9595BoostObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDSpeed_95959595BoostObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.dialogueTree.isRunning());
}
}
if (isConditionTrue_0) {
{gdjs.dialogueTree.startFrom("Speed");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "scrollText");
}
}

}


};gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDDefense_95959595BoostObjects2Objects = Hashtable.newFrom({"Defense_Boost": gdjs.Shop_321Code.GDDefense_9595BoostObjects2});
gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDItem_95959595Description_95959595Objects2Objects = Hashtable.newFrom({"Item_Description_": gdjs.Shop_321Code.GDItem_9595Description_9595Objects2});
gdjs.Shop_321Code.eventsList4 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "scrollText") >= gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().get("textScrollSpeed"));
if (isConditionTrue_0) {
{gdjs.dialogueTree.scrollClippedText();
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "scrollText");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "e");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.hasClippedScrollingCompleted();
}
if (isConditionTrue_0) {
{gdjs.dialogueTree.goToNextDialogueLine();
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "e");
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(8).setNumber(0.01);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.input.isKeyPressed(runtimeScene, "e"));
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(8).setNumber(0.05);
}
}

}


};gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDCoolDown_95959595DecreseObjects2Objects = Hashtable.newFrom({"CoolDown_Decrese": gdjs.Shop_321Code.GDCoolDown_9595DecreseObjects2});
gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDDamadge_95959595BoostObjects2Objects = Hashtable.newFrom({"Damadge_Boost": gdjs.Shop_321Code.GDDamadge_9595BoostObjects2});
gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDSpeed_95959595BoostObjects1Objects = Hashtable.newFrom({"Speed_Boost": gdjs.Shop_321Code.GDSpeed_9595BoostObjects1});
gdjs.Shop_321Code.eventsList5 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Defense_Boost"), gdjs.Shop_321Code.GDDefense_9595BoostObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDDefense_95959595BoostObjects2Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.dialogueTree.isRunning());
}
}
if (isConditionTrue_0) {
gdjs.Shop_321Code.GDItem_9595Description_9595Objects2.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDItem_95959595Description_95959595Objects2Objects, 297, 326, "");
}
{for(var i = 0, len = gdjs.Shop_321Code.GDItem_9595Description_9595Objects2.length ;i < len;++i) {
    gdjs.Shop_321Code.GDItem_9595Description_9595Objects2[i].getBehavior("Scale").setScaleX(0.3);
}
}
{for(var i = 0, len = gdjs.Shop_321Code.GDItem_9595Description_9595Objects2.length ;i < len;++i) {
    gdjs.Shop_321Code.GDItem_9595Description_9595Objects2[i].getBehavior("Scale").setScaleY(0.9);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "scrollText");
}
{gdjs.dialogueTree.startFrom("Defense");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.dialogueTree.isDialogueLineType("text");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Item_Description_"), gdjs.Shop_321Code.GDItem_9595Description_9595Objects2);
{for(var i = 0, len = gdjs.Shop_321Code.GDItem_9595Description_9595Objects2.length ;i < len;++i) {
    gdjs.Shop_321Code.GDItem_9595Description_9595Objects2[i].getBehavior("Text").setText(gdjs.dialogueTree.getClippedLineText());
}
}

{ //Subevents
gdjs.Shop_321Code.eventsList4(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("CoolDown_Decrese"), gdjs.Shop_321Code.GDCoolDown_9595DecreseObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDCoolDown_95959595DecreseObjects2Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.dialogueTree.isRunning());
}
}
if (isConditionTrue_0) {
{gdjs.dialogueTree.startFrom("CoolDown");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "scrollText");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Damadge_Boost"), gdjs.Shop_321Code.GDDamadge_9595BoostObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDDamadge_95959595BoostObjects2Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.dialogueTree.isRunning());
}
}
if (isConditionTrue_0) {
{gdjs.dialogueTree.startFrom("Damage");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "scrollText");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Speed_Boost"), gdjs.Shop_321Code.GDSpeed_9595BoostObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDSpeed_95959595BoostObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.dialogueTree.isRunning());
}
}
if (isConditionTrue_0) {
{gdjs.dialogueTree.startFrom("Speed");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "scrollText");
}
}

}


};gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDExitObjects1Objects = Hashtable.newFrom({"Exit": gdjs.Shop_321Code.GDExitObjects1});
gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDBuyObjects1Objects = Hashtable.newFrom({"Buy": gdjs.Shop_321Code.GDBuyObjects1});
gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDBuyObjects1Objects = Hashtable.newFrom({"Buy": gdjs.Shop_321Code.GDBuyObjects1});
gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDBuyObjects1Objects = Hashtable.newFrom({"Buy": gdjs.Shop_321Code.GDBuyObjects1});
gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDBuyObjects1Objects = Hashtable.newFrom({"Buy": gdjs.Shop_321Code.GDBuyObjects1});
gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDPause_95959595menuObjects1Objects = Hashtable.newFrom({"Pause_menu": gdjs.Shop_321Code.GDPause_9595menuObjects1});
gdjs.Shop_321Code.eventsList6 = function(runtimeScene) {

{


gdjs.Shop_321Code.eventsList1(runtimeScene);
}


{


gdjs.Shop_321Code.eventsList3(runtimeScene);
}


{


gdjs.Shop_321Code.eventsList5(runtimeScene);
}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.dialogueTree.loadFromJsonFile(runtimeScene, "INFO");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Exit"), gdjs.Shop_321Code.GDExitObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDExitObjects1Objects, runtimeScene, true, false, true);
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.popScene(runtimeScene);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Buy"), gdjs.Shop_321Code.GDBuyObjects1);
gdjs.copyArray(runtimeScene.getObjects("CoolDown_Decrese"), gdjs.Shop_321Code.GDCoolDown_9595DecreseObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDBuyObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(7).getAsNumber() == 5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Shop_321Code.GDBuyObjects1.length;i<l;++i) {
    if ( gdjs.Shop_321Code.GDBuyObjects1[i].getCenterYInScene() < (( gdjs.Shop_321Code.GDCoolDown_9595DecreseObjects1.length === 0 ) ? 0 :gdjs.Shop_321Code.GDCoolDown_9595DecreseObjects1[0].getPointY("")) ) {
        isConditionTrue_0 = true;
        gdjs.Shop_321Code.GDBuyObjects1[k] = gdjs.Shop_321Code.GDBuyObjects1[i];
        ++k;
    }
}
gdjs.Shop_321Code.GDBuyObjects1.length = k;
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(2).setBoolean(true);
}
{runtimeScene.getGame().getVariables().getFromIndex(7).sub(5);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Buy"), gdjs.Shop_321Code.GDBuyObjects1);
gdjs.copyArray(runtimeScene.getObjects("Defense_Boost"), gdjs.Shop_321Code.GDDefense_9595BoostObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDBuyObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(7).getAsNumber() == 5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Shop_321Code.GDBuyObjects1.length;i<l;++i) {
    if ( gdjs.Shop_321Code.GDBuyObjects1[i].getCenterYInScene() < (( gdjs.Shop_321Code.GDDefense_9595BoostObjects1.length === 0 ) ? 0 :gdjs.Shop_321Code.GDDefense_9595BoostObjects1[0].getPointY("")) ) {
        isConditionTrue_0 = true;
        gdjs.Shop_321Code.GDBuyObjects1[k] = gdjs.Shop_321Code.GDBuyObjects1[i];
        ++k;
    }
}
gdjs.Shop_321Code.GDBuyObjects1.length = k;
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(3).setBoolean(true);
}
{runtimeScene.getGame().getVariables().getFromIndex(7).sub(5);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Buy"), gdjs.Shop_321Code.GDBuyObjects1);
gdjs.copyArray(runtimeScene.getObjects("Damadge_Boost"), gdjs.Shop_321Code.GDDamadge_9595BoostObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDBuyObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(7).getAsNumber() == 5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Shop_321Code.GDBuyObjects1.length;i<l;++i) {
    if ( gdjs.Shop_321Code.GDBuyObjects1[i].getCenterYInScene() < (( gdjs.Shop_321Code.GDDamadge_9595BoostObjects1.length === 0 ) ? 0 :gdjs.Shop_321Code.GDDamadge_9595BoostObjects1[0].getPointY("")) ) {
        isConditionTrue_0 = true;
        gdjs.Shop_321Code.GDBuyObjects1[k] = gdjs.Shop_321Code.GDBuyObjects1[i];
        ++k;
    }
}
gdjs.Shop_321Code.GDBuyObjects1.length = k;
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(4).setBoolean(true);
}
{runtimeScene.getGame().getVariables().getFromIndex(7).sub(5);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Buy"), gdjs.Shop_321Code.GDBuyObjects1);
gdjs.copyArray(runtimeScene.getObjects("Speed_Boost"), gdjs.Shop_321Code.GDSpeed_9595BoostObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDBuyObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(7).getAsNumber() == 5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Shop_321Code.GDBuyObjects1.length;i<l;++i) {
    if ( gdjs.Shop_321Code.GDBuyObjects1[i].getCenterYInScene() < (( gdjs.Shop_321Code.GDSpeed_9595BoostObjects1.length === 0 ) ? 0 :gdjs.Shop_321Code.GDSpeed_9595BoostObjects1[0].getPointY("")) ) {
        isConditionTrue_0 = true;
        gdjs.Shop_321Code.GDBuyObjects1[k] = gdjs.Shop_321Code.GDBuyObjects1[i];
        ++k;
    }
}
gdjs.Shop_321Code.GDBuyObjects1.length = k;
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(5).setBoolean(true);
}
{runtimeScene.getGame().getVariables().getFromIndex(7).sub(5);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Score"), gdjs.Shop_321Code.GDScoreObjects1);
{for(var i = 0, len = gdjs.Shop_321Code.GDScoreObjects1.length ;i < len;++i) {
    gdjs.Shop_321Code.GDScoreObjects1[i].getBehavior("Text").setText("Money :" + runtimeScene.getGame().getVariables().getFromIndex(7).getAsString());
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Pause_menu"), gdjs.Shop_321Code.GDPause_9595menuObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Shop_321Code.mapOfGDgdjs_9546Shop_9595321Code_9546GDPause_95959595menuObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.pushScene(runtimeScene, "Pause menu");
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.Shop_321Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Shop_321Code.GDItem_9595Description_9595Objects1.length = 0;
gdjs.Shop_321Code.GDItem_9595Description_9595Objects2.length = 0;
gdjs.Shop_321Code.GDItem_9595Description_9595Objects3.length = 0;
gdjs.Shop_321Code.GDItem_9595Description_9595Objects4.length = 0;
gdjs.Shop_321Code.GDCoolDown_9595DecreseObjects1.length = 0;
gdjs.Shop_321Code.GDCoolDown_9595DecreseObjects2.length = 0;
gdjs.Shop_321Code.GDCoolDown_9595DecreseObjects3.length = 0;
gdjs.Shop_321Code.GDCoolDown_9595DecreseObjects4.length = 0;
gdjs.Shop_321Code.GDDefense_9595BoostObjects1.length = 0;
gdjs.Shop_321Code.GDDefense_9595BoostObjects2.length = 0;
gdjs.Shop_321Code.GDDefense_9595BoostObjects3.length = 0;
gdjs.Shop_321Code.GDDefense_9595BoostObjects4.length = 0;
gdjs.Shop_321Code.GDDamadge_9595BoostObjects1.length = 0;
gdjs.Shop_321Code.GDDamadge_9595BoostObjects2.length = 0;
gdjs.Shop_321Code.GDDamadge_9595BoostObjects3.length = 0;
gdjs.Shop_321Code.GDDamadge_9595BoostObjects4.length = 0;
gdjs.Shop_321Code.GDSpeed_9595BoostObjects1.length = 0;
gdjs.Shop_321Code.GDSpeed_9595BoostObjects2.length = 0;
gdjs.Shop_321Code.GDSpeed_9595BoostObjects3.length = 0;
gdjs.Shop_321Code.GDSpeed_9595BoostObjects4.length = 0;
gdjs.Shop_321Code.GDBlack_9595BoxObjects1.length = 0;
gdjs.Shop_321Code.GDBlack_9595BoxObjects2.length = 0;
gdjs.Shop_321Code.GDBlack_9595BoxObjects3.length = 0;
gdjs.Shop_321Code.GDBlack_9595BoxObjects4.length = 0;
gdjs.Shop_321Code.GDWhite_9595BoxObjects1.length = 0;
gdjs.Shop_321Code.GDWhite_9595BoxObjects2.length = 0;
gdjs.Shop_321Code.GDWhite_9595BoxObjects3.length = 0;
gdjs.Shop_321Code.GDWhite_9595BoxObjects4.length = 0;
gdjs.Shop_321Code.GDExitObjects1.length = 0;
gdjs.Shop_321Code.GDExitObjects2.length = 0;
gdjs.Shop_321Code.GDExitObjects3.length = 0;
gdjs.Shop_321Code.GDExitObjects4.length = 0;
gdjs.Shop_321Code.GDBuyObjects1.length = 0;
gdjs.Shop_321Code.GDBuyObjects2.length = 0;
gdjs.Shop_321Code.GDBuyObjects3.length = 0;
gdjs.Shop_321Code.GDBuyObjects4.length = 0;
gdjs.Shop_321Code.GDExit2Objects1.length = 0;
gdjs.Shop_321Code.GDExit2Objects2.length = 0;
gdjs.Shop_321Code.GDExit2Objects3.length = 0;
gdjs.Shop_321Code.GDExit2Objects4.length = 0;
gdjs.Shop_321Code.GDWood_9595SignObjects1.length = 0;
gdjs.Shop_321Code.GDWood_9595SignObjects2.length = 0;
gdjs.Shop_321Code.GDWood_9595SignObjects3.length = 0;
gdjs.Shop_321Code.GDWood_9595SignObjects4.length = 0;
gdjs.Shop_321Code.GDStory_9595SignObjects1.length = 0;
gdjs.Shop_321Code.GDStory_9595SignObjects2.length = 0;
gdjs.Shop_321Code.GDStory_9595SignObjects3.length = 0;
gdjs.Shop_321Code.GDStory_9595SignObjects4.length = 0;
gdjs.Shop_321Code.GDSign_9595TextObjects1.length = 0;
gdjs.Shop_321Code.GDSign_9595TextObjects2.length = 0;
gdjs.Shop_321Code.GDSign_9595TextObjects3.length = 0;
gdjs.Shop_321Code.GDSign_9595TextObjects4.length = 0;
gdjs.Shop_321Code.GDPause_9595menuObjects1.length = 0;
gdjs.Shop_321Code.GDPause_9595menuObjects2.length = 0;
gdjs.Shop_321Code.GDPause_9595menuObjects3.length = 0;
gdjs.Shop_321Code.GDPause_9595menuObjects4.length = 0;
gdjs.Shop_321Code.GDNewSpriteObjects1.length = 0;
gdjs.Shop_321Code.GDNewSpriteObjects2.length = 0;
gdjs.Shop_321Code.GDNewSpriteObjects3.length = 0;
gdjs.Shop_321Code.GDNewSpriteObjects4.length = 0;
gdjs.Shop_321Code.GDNewSprite2Objects1.length = 0;
gdjs.Shop_321Code.GDNewSprite2Objects2.length = 0;
gdjs.Shop_321Code.GDNewSprite2Objects3.length = 0;
gdjs.Shop_321Code.GDNewSprite2Objects4.length = 0;
gdjs.Shop_321Code.GDScoreObjects1.length = 0;
gdjs.Shop_321Code.GDScoreObjects2.length = 0;
gdjs.Shop_321Code.GDScoreObjects3.length = 0;
gdjs.Shop_321Code.GDScoreObjects4.length = 0;

gdjs.Shop_321Code.eventsList6(runtimeScene);
gdjs.Shop_321Code.GDItem_9595Description_9595Objects1.length = 0;
gdjs.Shop_321Code.GDItem_9595Description_9595Objects2.length = 0;
gdjs.Shop_321Code.GDItem_9595Description_9595Objects3.length = 0;
gdjs.Shop_321Code.GDItem_9595Description_9595Objects4.length = 0;
gdjs.Shop_321Code.GDCoolDown_9595DecreseObjects1.length = 0;
gdjs.Shop_321Code.GDCoolDown_9595DecreseObjects2.length = 0;
gdjs.Shop_321Code.GDCoolDown_9595DecreseObjects3.length = 0;
gdjs.Shop_321Code.GDCoolDown_9595DecreseObjects4.length = 0;
gdjs.Shop_321Code.GDDefense_9595BoostObjects1.length = 0;
gdjs.Shop_321Code.GDDefense_9595BoostObjects2.length = 0;
gdjs.Shop_321Code.GDDefense_9595BoostObjects3.length = 0;
gdjs.Shop_321Code.GDDefense_9595BoostObjects4.length = 0;
gdjs.Shop_321Code.GDDamadge_9595BoostObjects1.length = 0;
gdjs.Shop_321Code.GDDamadge_9595BoostObjects2.length = 0;
gdjs.Shop_321Code.GDDamadge_9595BoostObjects3.length = 0;
gdjs.Shop_321Code.GDDamadge_9595BoostObjects4.length = 0;
gdjs.Shop_321Code.GDSpeed_9595BoostObjects1.length = 0;
gdjs.Shop_321Code.GDSpeed_9595BoostObjects2.length = 0;
gdjs.Shop_321Code.GDSpeed_9595BoostObjects3.length = 0;
gdjs.Shop_321Code.GDSpeed_9595BoostObjects4.length = 0;
gdjs.Shop_321Code.GDBlack_9595BoxObjects1.length = 0;
gdjs.Shop_321Code.GDBlack_9595BoxObjects2.length = 0;
gdjs.Shop_321Code.GDBlack_9595BoxObjects3.length = 0;
gdjs.Shop_321Code.GDBlack_9595BoxObjects4.length = 0;
gdjs.Shop_321Code.GDWhite_9595BoxObjects1.length = 0;
gdjs.Shop_321Code.GDWhite_9595BoxObjects2.length = 0;
gdjs.Shop_321Code.GDWhite_9595BoxObjects3.length = 0;
gdjs.Shop_321Code.GDWhite_9595BoxObjects4.length = 0;
gdjs.Shop_321Code.GDExitObjects1.length = 0;
gdjs.Shop_321Code.GDExitObjects2.length = 0;
gdjs.Shop_321Code.GDExitObjects3.length = 0;
gdjs.Shop_321Code.GDExitObjects4.length = 0;
gdjs.Shop_321Code.GDBuyObjects1.length = 0;
gdjs.Shop_321Code.GDBuyObjects2.length = 0;
gdjs.Shop_321Code.GDBuyObjects3.length = 0;
gdjs.Shop_321Code.GDBuyObjects4.length = 0;
gdjs.Shop_321Code.GDExit2Objects1.length = 0;
gdjs.Shop_321Code.GDExit2Objects2.length = 0;
gdjs.Shop_321Code.GDExit2Objects3.length = 0;
gdjs.Shop_321Code.GDExit2Objects4.length = 0;
gdjs.Shop_321Code.GDWood_9595SignObjects1.length = 0;
gdjs.Shop_321Code.GDWood_9595SignObjects2.length = 0;
gdjs.Shop_321Code.GDWood_9595SignObjects3.length = 0;
gdjs.Shop_321Code.GDWood_9595SignObjects4.length = 0;
gdjs.Shop_321Code.GDStory_9595SignObjects1.length = 0;
gdjs.Shop_321Code.GDStory_9595SignObjects2.length = 0;
gdjs.Shop_321Code.GDStory_9595SignObjects3.length = 0;
gdjs.Shop_321Code.GDStory_9595SignObjects4.length = 0;
gdjs.Shop_321Code.GDSign_9595TextObjects1.length = 0;
gdjs.Shop_321Code.GDSign_9595TextObjects2.length = 0;
gdjs.Shop_321Code.GDSign_9595TextObjects3.length = 0;
gdjs.Shop_321Code.GDSign_9595TextObjects4.length = 0;
gdjs.Shop_321Code.GDPause_9595menuObjects1.length = 0;
gdjs.Shop_321Code.GDPause_9595menuObjects2.length = 0;
gdjs.Shop_321Code.GDPause_9595menuObjects3.length = 0;
gdjs.Shop_321Code.GDPause_9595menuObjects4.length = 0;
gdjs.Shop_321Code.GDNewSpriteObjects1.length = 0;
gdjs.Shop_321Code.GDNewSpriteObjects2.length = 0;
gdjs.Shop_321Code.GDNewSpriteObjects3.length = 0;
gdjs.Shop_321Code.GDNewSpriteObjects4.length = 0;
gdjs.Shop_321Code.GDNewSprite2Objects1.length = 0;
gdjs.Shop_321Code.GDNewSprite2Objects2.length = 0;
gdjs.Shop_321Code.GDNewSprite2Objects3.length = 0;
gdjs.Shop_321Code.GDNewSprite2Objects4.length = 0;
gdjs.Shop_321Code.GDScoreObjects1.length = 0;
gdjs.Shop_321Code.GDScoreObjects2.length = 0;
gdjs.Shop_321Code.GDScoreObjects3.length = 0;
gdjs.Shop_321Code.GDScoreObjects4.length = 0;


return;

}

gdjs['Shop_321Code'] = gdjs.Shop_321Code;
