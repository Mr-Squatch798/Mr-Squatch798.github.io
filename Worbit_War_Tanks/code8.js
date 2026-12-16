gdjs.Win_32SceneCode = {};
gdjs.Win_32SceneCode.localVariables = [];
gdjs.Win_32SceneCode.idToCallbackMap = new Map();
gdjs.Win_32SceneCode.GDWin_9595TxtObjects1= [];
gdjs.Win_32SceneCode.GDWin_9595TxtObjects2= [];
gdjs.Win_32SceneCode.GDWin_9595TxtObjects3= [];
gdjs.Win_32SceneCode.GDWin_9595Text2Objects1= [];
gdjs.Win_32SceneCode.GDWin_9595Text2Objects2= [];
gdjs.Win_32SceneCode.GDWin_9595Text2Objects3= [];
gdjs.Win_32SceneCode.GDWin_9595Txt3Objects1= [];
gdjs.Win_32SceneCode.GDWin_9595Txt3Objects2= [];
gdjs.Win_32SceneCode.GDWin_9595Txt3Objects3= [];
gdjs.Win_32SceneCode.GDWood_9595SignObjects1= [];
gdjs.Win_32SceneCode.GDWood_9595SignObjects2= [];
gdjs.Win_32SceneCode.GDWood_9595SignObjects3= [];
gdjs.Win_32SceneCode.GDStory_9595SignObjects1= [];
gdjs.Win_32SceneCode.GDStory_9595SignObjects2= [];
gdjs.Win_32SceneCode.GDStory_9595SignObjects3= [];
gdjs.Win_32SceneCode.GDSign_9595TextObjects1= [];
gdjs.Win_32SceneCode.GDSign_9595TextObjects2= [];
gdjs.Win_32SceneCode.GDSign_9595TextObjects3= [];
gdjs.Win_32SceneCode.GDPause_9595menuObjects1= [];
gdjs.Win_32SceneCode.GDPause_9595menuObjects2= [];
gdjs.Win_32SceneCode.GDPause_9595menuObjects3= [];
gdjs.Win_32SceneCode.GDNewSpriteObjects1= [];
gdjs.Win_32SceneCode.GDNewSpriteObjects2= [];
gdjs.Win_32SceneCode.GDNewSpriteObjects3= [];
gdjs.Win_32SceneCode.GDNewSprite2Objects1= [];
gdjs.Win_32SceneCode.GDNewSprite2Objects2= [];
gdjs.Win_32SceneCode.GDNewSprite2Objects3= [];
gdjs.Win_32SceneCode.GDScoreObjects1= [];
gdjs.Win_32SceneCode.GDScoreObjects2= [];
gdjs.Win_32SceneCode.GDScoreObjects3= [];


gdjs.Win_32SceneCode.asyncCallback17783532 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Win_32SceneCode.localVariables);
gdjs.copyArray(runtimeScene.getObjects("Win_Txt3"), gdjs.Win_32SceneCode.GDWin_9595Txt3Objects3);
{for(var i = 0, len = gdjs.Win_32SceneCode.GDWin_9595Txt3Objects3.length ;i < len;++i) {
    gdjs.Win_32SceneCode.GDWin_9595Txt3Objects3[i].getBehavior("Tween").addObjectOpacityTween3("Opacity", "TextFadeIn", 255, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInQuad", ""), 1.5, false);
}
}
gdjs.Win_32SceneCode.localVariables.length = 0;
}
gdjs.Win_32SceneCode.idToCallbackMap.set(17783532, gdjs.Win_32SceneCode.asyncCallback17783532);
gdjs.Win_32SceneCode.eventsList0 = function(runtimeScene, asyncObjectsList) {

{


{
const parentAsyncObjectsList = asyncObjectsList;
{
const asyncObjectsList = gdjs.LongLivedObjectsList.from(parentAsyncObjectsList);
asyncObjectsList.backupLocalVariablesContainers(gdjs.Win_32SceneCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.Win_32SceneCode.asyncCallback17783532(runtimeScene, asyncObjectsList)), 17783532, asyncObjectsList);
}
}

}


};gdjs.Win_32SceneCode.asyncCallback17784140 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Win_32SceneCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Win_Text2"), gdjs.Win_32SceneCode.GDWin_9595Text2Objects2);

{for(var i = 0, len = gdjs.Win_32SceneCode.GDWin_9595Text2Objects2.length ;i < len;++i) {
    gdjs.Win_32SceneCode.GDWin_9595Text2Objects2[i].getBehavior("Tween").addObjectOpacityTween3("Opacity", "TextFadeIn", 255, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInQuad", ""), 1.5, false);
}
}

{ //Subevents
gdjs.Win_32SceneCode.eventsList0(runtimeScene, asyncObjectsList);} //End of subevents
gdjs.Win_32SceneCode.localVariables.length = 0;
}
gdjs.Win_32SceneCode.idToCallbackMap.set(17784140, gdjs.Win_32SceneCode.asyncCallback17784140);
gdjs.Win_32SceneCode.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Win_32SceneCode.localVariables);
for (const obj of gdjs.Win_32SceneCode.GDWin_9595Text2Objects1) asyncObjectsList.addObject("Win_Text2", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2), (runtimeScene) => (gdjs.Win_32SceneCode.asyncCallback17784140(runtimeScene, asyncObjectsList)), 17784140, asyncObjectsList);
}
}

}


};gdjs.Win_32SceneCode.mapOfGDgdjs_9546Win_959532SceneCode_9546GDWin_95959595Text2Objects1Objects = Hashtable.newFrom({"Win_Text2": gdjs.Win_32SceneCode.GDWin_9595Text2Objects1});
gdjs.Win_32SceneCode.mapOfGDgdjs_9546Win_959532SceneCode_9546GDWin_95959595Txt3Objects1Objects = Hashtable.newFrom({"Win_Txt3": gdjs.Win_32SceneCode.GDWin_9595Txt3Objects1});
gdjs.Win_32SceneCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Win_Text2"), gdjs.Win_32SceneCode.GDWin_9595Text2Objects1);
gdjs.copyArray(runtimeScene.getObjects("Win_Txt"), gdjs.Win_32SceneCode.GDWin_9595TxtObjects1);
{for(var i = 0, len = gdjs.Win_32SceneCode.GDWin_9595TxtObjects1.length ;i < len;++i) {
    gdjs.Win_32SceneCode.GDWin_9595TxtObjects1[i].getBehavior("Opacity").setOpacity(0);
}
}
{for(var i = 0, len = gdjs.Win_32SceneCode.GDWin_9595Text2Objects1.length ;i < len;++i) {
    gdjs.Win_32SceneCode.GDWin_9595Text2Objects1[i].getBehavior("Opacity").setOpacity(0);
}
}
{for(var i = 0, len = gdjs.Win_32SceneCode.GDWin_9595TxtObjects1.length ;i < len;++i) {
    gdjs.Win_32SceneCode.GDWin_9595TxtObjects1[i].getBehavior("Tween").addObjectOpacityTween3("Opacity", "TextFadeIn", 255, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInQuad", ""), 1.5, false);
}
}

{ //Subevents
gdjs.Win_32SceneCode.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Win_Text2"), gdjs.Win_32SceneCode.GDWin_9595Text2Objects1);
gdjs.copyArray(runtimeScene.getObjects("Win_Txt"), gdjs.Win_32SceneCode.GDWin_9595TxtObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Win_32SceneCode.GDWin_9595TxtObjects1.length;i<l;++i) {
    if ( gdjs.Win_32SceneCode.GDWin_9595TxtObjects1[i].getBehavior("Tween").hasFinished("TextFadeIn") ) {
        isConditionTrue_0 = true;
        gdjs.Win_32SceneCode.GDWin_9595TxtObjects1[k] = gdjs.Win_32SceneCode.GDWin_9595TxtObjects1[i];
        ++k;
    }
}
gdjs.Win_32SceneCode.GDWin_9595TxtObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Win_32SceneCode.mapOfGDgdjs_9546Win_959532SceneCode_9546GDWin_95959595Text2Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Level 1", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Win_Txt"), gdjs.Win_32SceneCode.GDWin_9595TxtObjects1);
gdjs.copyArray(runtimeScene.getObjects("Win_Txt3"), gdjs.Win_32SceneCode.GDWin_9595Txt3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Win_32SceneCode.GDWin_9595TxtObjects1.length;i<l;++i) {
    if ( gdjs.Win_32SceneCode.GDWin_9595TxtObjects1[i].getBehavior("Tween").hasFinished("TextFadeIn") ) {
        isConditionTrue_0 = true;
        gdjs.Win_32SceneCode.GDWin_9595TxtObjects1[k] = gdjs.Win_32SceneCode.GDWin_9595TxtObjects1[i];
        ++k;
    }
}
gdjs.Win_32SceneCode.GDWin_9595TxtObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Win_32SceneCode.mapOfGDgdjs_9546Win_959532SceneCode_9546GDWin_95959595Txt3Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Start", false);
}
}

}


};

gdjs.Win_32SceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Win_32SceneCode.GDWin_9595TxtObjects1.length = 0;
gdjs.Win_32SceneCode.GDWin_9595TxtObjects2.length = 0;
gdjs.Win_32SceneCode.GDWin_9595TxtObjects3.length = 0;
gdjs.Win_32SceneCode.GDWin_9595Text2Objects1.length = 0;
gdjs.Win_32SceneCode.GDWin_9595Text2Objects2.length = 0;
gdjs.Win_32SceneCode.GDWin_9595Text2Objects3.length = 0;
gdjs.Win_32SceneCode.GDWin_9595Txt3Objects1.length = 0;
gdjs.Win_32SceneCode.GDWin_9595Txt3Objects2.length = 0;
gdjs.Win_32SceneCode.GDWin_9595Txt3Objects3.length = 0;
gdjs.Win_32SceneCode.GDWood_9595SignObjects1.length = 0;
gdjs.Win_32SceneCode.GDWood_9595SignObjects2.length = 0;
gdjs.Win_32SceneCode.GDWood_9595SignObjects3.length = 0;
gdjs.Win_32SceneCode.GDStory_9595SignObjects1.length = 0;
gdjs.Win_32SceneCode.GDStory_9595SignObjects2.length = 0;
gdjs.Win_32SceneCode.GDStory_9595SignObjects3.length = 0;
gdjs.Win_32SceneCode.GDSign_9595TextObjects1.length = 0;
gdjs.Win_32SceneCode.GDSign_9595TextObjects2.length = 0;
gdjs.Win_32SceneCode.GDSign_9595TextObjects3.length = 0;
gdjs.Win_32SceneCode.GDPause_9595menuObjects1.length = 0;
gdjs.Win_32SceneCode.GDPause_9595menuObjects2.length = 0;
gdjs.Win_32SceneCode.GDPause_9595menuObjects3.length = 0;
gdjs.Win_32SceneCode.GDNewSpriteObjects1.length = 0;
gdjs.Win_32SceneCode.GDNewSpriteObjects2.length = 0;
gdjs.Win_32SceneCode.GDNewSpriteObjects3.length = 0;
gdjs.Win_32SceneCode.GDNewSprite2Objects1.length = 0;
gdjs.Win_32SceneCode.GDNewSprite2Objects2.length = 0;
gdjs.Win_32SceneCode.GDNewSprite2Objects3.length = 0;
gdjs.Win_32SceneCode.GDScoreObjects1.length = 0;
gdjs.Win_32SceneCode.GDScoreObjects2.length = 0;
gdjs.Win_32SceneCode.GDScoreObjects3.length = 0;

gdjs.Win_32SceneCode.eventsList2(runtimeScene);
gdjs.Win_32SceneCode.GDWin_9595TxtObjects1.length = 0;
gdjs.Win_32SceneCode.GDWin_9595TxtObjects2.length = 0;
gdjs.Win_32SceneCode.GDWin_9595TxtObjects3.length = 0;
gdjs.Win_32SceneCode.GDWin_9595Text2Objects1.length = 0;
gdjs.Win_32SceneCode.GDWin_9595Text2Objects2.length = 0;
gdjs.Win_32SceneCode.GDWin_9595Text2Objects3.length = 0;
gdjs.Win_32SceneCode.GDWin_9595Txt3Objects1.length = 0;
gdjs.Win_32SceneCode.GDWin_9595Txt3Objects2.length = 0;
gdjs.Win_32SceneCode.GDWin_9595Txt3Objects3.length = 0;
gdjs.Win_32SceneCode.GDWood_9595SignObjects1.length = 0;
gdjs.Win_32SceneCode.GDWood_9595SignObjects2.length = 0;
gdjs.Win_32SceneCode.GDWood_9595SignObjects3.length = 0;
gdjs.Win_32SceneCode.GDStory_9595SignObjects1.length = 0;
gdjs.Win_32SceneCode.GDStory_9595SignObjects2.length = 0;
gdjs.Win_32SceneCode.GDStory_9595SignObjects3.length = 0;
gdjs.Win_32SceneCode.GDSign_9595TextObjects1.length = 0;
gdjs.Win_32SceneCode.GDSign_9595TextObjects2.length = 0;
gdjs.Win_32SceneCode.GDSign_9595TextObjects3.length = 0;
gdjs.Win_32SceneCode.GDPause_9595menuObjects1.length = 0;
gdjs.Win_32SceneCode.GDPause_9595menuObjects2.length = 0;
gdjs.Win_32SceneCode.GDPause_9595menuObjects3.length = 0;
gdjs.Win_32SceneCode.GDNewSpriteObjects1.length = 0;
gdjs.Win_32SceneCode.GDNewSpriteObjects2.length = 0;
gdjs.Win_32SceneCode.GDNewSpriteObjects3.length = 0;
gdjs.Win_32SceneCode.GDNewSprite2Objects1.length = 0;
gdjs.Win_32SceneCode.GDNewSprite2Objects2.length = 0;
gdjs.Win_32SceneCode.GDNewSprite2Objects3.length = 0;
gdjs.Win_32SceneCode.GDScoreObjects1.length = 0;
gdjs.Win_32SceneCode.GDScoreObjects2.length = 0;
gdjs.Win_32SceneCode.GDScoreObjects3.length = 0;


return;

}

gdjs['Win_32SceneCode'] = gdjs.Win_32SceneCode;
