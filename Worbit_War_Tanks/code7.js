gdjs.Death_32SceneCode = {};
gdjs.Death_32SceneCode.localVariables = [];
gdjs.Death_32SceneCode.idToCallbackMap = new Map();
gdjs.Death_32SceneCode.GDDeath_9595TxtObjects1= [];
gdjs.Death_32SceneCode.GDDeath_9595TxtObjects2= [];
gdjs.Death_32SceneCode.GDDeath_9595TxtObjects3= [];
gdjs.Death_32SceneCode.GDDeath_9595Txt2Objects1= [];
gdjs.Death_32SceneCode.GDDeath_9595Txt2Objects2= [];
gdjs.Death_32SceneCode.GDDeath_9595Txt2Objects3= [];
gdjs.Death_32SceneCode.GDDeath_9595Txt3Objects1= [];
gdjs.Death_32SceneCode.GDDeath_9595Txt3Objects2= [];
gdjs.Death_32SceneCode.GDDeath_9595Txt3Objects3= [];
gdjs.Death_32SceneCode.GDWood_9595SignObjects1= [];
gdjs.Death_32SceneCode.GDWood_9595SignObjects2= [];
gdjs.Death_32SceneCode.GDWood_9595SignObjects3= [];
gdjs.Death_32SceneCode.GDStory_9595SignObjects1= [];
gdjs.Death_32SceneCode.GDStory_9595SignObjects2= [];
gdjs.Death_32SceneCode.GDStory_9595SignObjects3= [];
gdjs.Death_32SceneCode.GDSign_9595TextObjects1= [];
gdjs.Death_32SceneCode.GDSign_9595TextObjects2= [];
gdjs.Death_32SceneCode.GDSign_9595TextObjects3= [];
gdjs.Death_32SceneCode.GDPause_9595menuObjects1= [];
gdjs.Death_32SceneCode.GDPause_9595menuObjects2= [];
gdjs.Death_32SceneCode.GDPause_9595menuObjects3= [];
gdjs.Death_32SceneCode.GDNewSpriteObjects1= [];
gdjs.Death_32SceneCode.GDNewSpriteObjects2= [];
gdjs.Death_32SceneCode.GDNewSpriteObjects3= [];
gdjs.Death_32SceneCode.GDNewSprite2Objects1= [];
gdjs.Death_32SceneCode.GDNewSprite2Objects2= [];
gdjs.Death_32SceneCode.GDNewSprite2Objects3= [];
gdjs.Death_32SceneCode.GDScoreObjects1= [];
gdjs.Death_32SceneCode.GDScoreObjects2= [];
gdjs.Death_32SceneCode.GDScoreObjects3= [];


gdjs.Death_32SceneCode.asyncCallback17723188 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Death_32SceneCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Death_Txt3"), gdjs.Death_32SceneCode.GDDeath_9595Txt3Objects3);

{for(var i = 0, len = gdjs.Death_32SceneCode.GDDeath_9595Txt3Objects3.length ;i < len;++i) {
    gdjs.Death_32SceneCode.GDDeath_9595Txt3Objects3[i].getBehavior("Tween").addObjectOpacityTween3("Opacity", "TextFadeIn", 255, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInQuad", ""), 1.5, false);
}
}
gdjs.Death_32SceneCode.localVariables.length = 0;
}
gdjs.Death_32SceneCode.idToCallbackMap.set(17723188, gdjs.Death_32SceneCode.asyncCallback17723188);
gdjs.Death_32SceneCode.eventsList0 = function(runtimeScene, asyncObjectsList) {

{


{
const parentAsyncObjectsList = asyncObjectsList;
{
const asyncObjectsList = gdjs.LongLivedObjectsList.from(parentAsyncObjectsList);
asyncObjectsList.backupLocalVariablesContainers(gdjs.Death_32SceneCode.localVariables);
/* Don't save Death_Txt3 as it will be provided by the parent asyncObjectsList. */
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.Death_32SceneCode.asyncCallback17723188(runtimeScene, asyncObjectsList)), 17723188, asyncObjectsList);
}
}

}


};gdjs.Death_32SceneCode.asyncCallback17722116 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Death_32SceneCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Death_Txt2"), gdjs.Death_32SceneCode.GDDeath_9595Txt2Objects2);

{for(var i = 0, len = gdjs.Death_32SceneCode.GDDeath_9595Txt2Objects2.length ;i < len;++i) {
    gdjs.Death_32SceneCode.GDDeath_9595Txt2Objects2[i].getBehavior("Tween").addObjectOpacityTween3("Opacity", "TextFadeIn", 255, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInQuad", ""), 1.5, false);
}
}

{ //Subevents
gdjs.Death_32SceneCode.eventsList0(runtimeScene, asyncObjectsList);} //End of subevents
gdjs.Death_32SceneCode.localVariables.length = 0;
}
gdjs.Death_32SceneCode.idToCallbackMap.set(17722116, gdjs.Death_32SceneCode.asyncCallback17722116);
gdjs.Death_32SceneCode.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Death_32SceneCode.localVariables);
for (const obj of gdjs.Death_32SceneCode.GDDeath_9595Txt2Objects1) asyncObjectsList.addObject("Death_Txt2", obj);
for (const obj of gdjs.Death_32SceneCode.GDDeath_9595Txt3Objects1) asyncObjectsList.addObject("Death_Txt3", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2), (runtimeScene) => (gdjs.Death_32SceneCode.asyncCallback17722116(runtimeScene, asyncObjectsList)), 17722116, asyncObjectsList);
}
}

}


};gdjs.Death_32SceneCode.mapOfGDgdjs_9546Death_959532SceneCode_9546GDDeath_95959595Txt2Objects1Objects = Hashtable.newFrom({"Death_Txt2": gdjs.Death_32SceneCode.GDDeath_9595Txt2Objects1});
gdjs.Death_32SceneCode.mapOfGDgdjs_9546Death_959532SceneCode_9546GDDeath_95959595Txt2Objects1Objects = Hashtable.newFrom({"Death_Txt2": gdjs.Death_32SceneCode.GDDeath_9595Txt2Objects1});
gdjs.Death_32SceneCode.mapOfGDgdjs_9546Death_959532SceneCode_9546GDDeath_95959595Txt3Objects1Objects = Hashtable.newFrom({"Death_Txt3": gdjs.Death_32SceneCode.GDDeath_9595Txt3Objects1});
gdjs.Death_32SceneCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Death_Txt"), gdjs.Death_32SceneCode.GDDeath_9595TxtObjects1);
gdjs.copyArray(runtimeScene.getObjects("Death_Txt2"), gdjs.Death_32SceneCode.GDDeath_9595Txt2Objects1);
gdjs.copyArray(runtimeScene.getObjects("Death_Txt3"), gdjs.Death_32SceneCode.GDDeath_9595Txt3Objects1);
{for(var i = 0, len = gdjs.Death_32SceneCode.GDDeath_9595TxtObjects1.length ;i < len;++i) {
    gdjs.Death_32SceneCode.GDDeath_9595TxtObjects1[i].getBehavior("Opacity").setOpacity(0);
}
}
{for(var i = 0, len = gdjs.Death_32SceneCode.GDDeath_9595Txt2Objects1.length ;i < len;++i) {
    gdjs.Death_32SceneCode.GDDeath_9595Txt2Objects1[i].getBehavior("Opacity").setOpacity(0);
}
}
{for(var i = 0, len = gdjs.Death_32SceneCode.GDDeath_9595Txt3Objects1.length ;i < len;++i) {
    gdjs.Death_32SceneCode.GDDeath_9595Txt3Objects1[i].getBehavior("Opacity").setOpacity(0);
}
}
{for(var i = 0, len = gdjs.Death_32SceneCode.GDDeath_9595TxtObjects1.length ;i < len;++i) {
    gdjs.Death_32SceneCode.GDDeath_9595TxtObjects1[i].getBehavior("Tween").addObjectOpacityTween3("Opacity", "TextFadeIn", 255, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInQuad", ""), 1.5, false);
}
}

{ //Subevents
gdjs.Death_32SceneCode.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Death_Txt"), gdjs.Death_32SceneCode.GDDeath_9595TxtObjects1);
gdjs.copyArray(runtimeScene.getObjects("Death_Txt2"), gdjs.Death_32SceneCode.GDDeath_9595Txt2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Death_32SceneCode.GDDeath_9595TxtObjects1.length;i<l;++i) {
    if ( gdjs.Death_32SceneCode.GDDeath_9595TxtObjects1[i].getBehavior("Tween").hasFinished("TextFadeIn") ) {
        isConditionTrue_0 = true;
        gdjs.Death_32SceneCode.GDDeath_9595TxtObjects1[k] = gdjs.Death_32SceneCode.GDDeath_9595TxtObjects1[i];
        ++k;
    }
}
gdjs.Death_32SceneCode.GDDeath_9595TxtObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Death_32SceneCode.mapOfGDgdjs_9546Death_959532SceneCode_9546GDDeath_95959595Txt2Objects1Objects, runtimeScene, true, false, true);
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

gdjs.copyArray(runtimeScene.getObjects("Death_Txt"), gdjs.Death_32SceneCode.GDDeath_9595TxtObjects1);
gdjs.copyArray(runtimeScene.getObjects("Death_Txt2"), gdjs.Death_32SceneCode.GDDeath_9595Txt2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Death_32SceneCode.GDDeath_9595TxtObjects1.length;i<l;++i) {
    if ( gdjs.Death_32SceneCode.GDDeath_9595TxtObjects1[i].getBehavior("Tween").hasFinished("TextFadeIn") ) {
        isConditionTrue_0 = true;
        gdjs.Death_32SceneCode.GDDeath_9595TxtObjects1[k] = gdjs.Death_32SceneCode.GDDeath_9595TxtObjects1[i];
        ++k;
    }
}
gdjs.Death_32SceneCode.GDDeath_9595TxtObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Death_32SceneCode.mapOfGDgdjs_9546Death_959532SceneCode_9546GDDeath_95959595Txt2Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(10).getAsBoolean();
}
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Level 4", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Death_Txt"), gdjs.Death_32SceneCode.GDDeath_9595TxtObjects1);
gdjs.copyArray(runtimeScene.getObjects("Death_Txt3"), gdjs.Death_32SceneCode.GDDeath_9595Txt3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Death_32SceneCode.GDDeath_9595TxtObjects1.length;i<l;++i) {
    if ( gdjs.Death_32SceneCode.GDDeath_9595TxtObjects1[i].getBehavior("Tween").hasFinished("TextFadeIn") ) {
        isConditionTrue_0 = true;
        gdjs.Death_32SceneCode.GDDeath_9595TxtObjects1[k] = gdjs.Death_32SceneCode.GDDeath_9595TxtObjects1[i];
        ++k;
    }
}
gdjs.Death_32SceneCode.GDDeath_9595TxtObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Death_32SceneCode.mapOfGDgdjs_9546Death_959532SceneCode_9546GDDeath_95959595Txt3Objects1Objects, runtimeScene, true, false, true);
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

gdjs.Death_32SceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Death_32SceneCode.GDDeath_9595TxtObjects1.length = 0;
gdjs.Death_32SceneCode.GDDeath_9595TxtObjects2.length = 0;
gdjs.Death_32SceneCode.GDDeath_9595TxtObjects3.length = 0;
gdjs.Death_32SceneCode.GDDeath_9595Txt2Objects1.length = 0;
gdjs.Death_32SceneCode.GDDeath_9595Txt2Objects2.length = 0;
gdjs.Death_32SceneCode.GDDeath_9595Txt2Objects3.length = 0;
gdjs.Death_32SceneCode.GDDeath_9595Txt3Objects1.length = 0;
gdjs.Death_32SceneCode.GDDeath_9595Txt3Objects2.length = 0;
gdjs.Death_32SceneCode.GDDeath_9595Txt3Objects3.length = 0;
gdjs.Death_32SceneCode.GDWood_9595SignObjects1.length = 0;
gdjs.Death_32SceneCode.GDWood_9595SignObjects2.length = 0;
gdjs.Death_32SceneCode.GDWood_9595SignObjects3.length = 0;
gdjs.Death_32SceneCode.GDStory_9595SignObjects1.length = 0;
gdjs.Death_32SceneCode.GDStory_9595SignObjects2.length = 0;
gdjs.Death_32SceneCode.GDStory_9595SignObjects3.length = 0;
gdjs.Death_32SceneCode.GDSign_9595TextObjects1.length = 0;
gdjs.Death_32SceneCode.GDSign_9595TextObjects2.length = 0;
gdjs.Death_32SceneCode.GDSign_9595TextObjects3.length = 0;
gdjs.Death_32SceneCode.GDPause_9595menuObjects1.length = 0;
gdjs.Death_32SceneCode.GDPause_9595menuObjects2.length = 0;
gdjs.Death_32SceneCode.GDPause_9595menuObjects3.length = 0;
gdjs.Death_32SceneCode.GDNewSpriteObjects1.length = 0;
gdjs.Death_32SceneCode.GDNewSpriteObjects2.length = 0;
gdjs.Death_32SceneCode.GDNewSpriteObjects3.length = 0;
gdjs.Death_32SceneCode.GDNewSprite2Objects1.length = 0;
gdjs.Death_32SceneCode.GDNewSprite2Objects2.length = 0;
gdjs.Death_32SceneCode.GDNewSprite2Objects3.length = 0;
gdjs.Death_32SceneCode.GDScoreObjects1.length = 0;
gdjs.Death_32SceneCode.GDScoreObjects2.length = 0;
gdjs.Death_32SceneCode.GDScoreObjects3.length = 0;

gdjs.Death_32SceneCode.eventsList2(runtimeScene);
gdjs.Death_32SceneCode.GDDeath_9595TxtObjects1.length = 0;
gdjs.Death_32SceneCode.GDDeath_9595TxtObjects2.length = 0;
gdjs.Death_32SceneCode.GDDeath_9595TxtObjects3.length = 0;
gdjs.Death_32SceneCode.GDDeath_9595Txt2Objects1.length = 0;
gdjs.Death_32SceneCode.GDDeath_9595Txt2Objects2.length = 0;
gdjs.Death_32SceneCode.GDDeath_9595Txt2Objects3.length = 0;
gdjs.Death_32SceneCode.GDDeath_9595Txt3Objects1.length = 0;
gdjs.Death_32SceneCode.GDDeath_9595Txt3Objects2.length = 0;
gdjs.Death_32SceneCode.GDDeath_9595Txt3Objects3.length = 0;
gdjs.Death_32SceneCode.GDWood_9595SignObjects1.length = 0;
gdjs.Death_32SceneCode.GDWood_9595SignObjects2.length = 0;
gdjs.Death_32SceneCode.GDWood_9595SignObjects3.length = 0;
gdjs.Death_32SceneCode.GDStory_9595SignObjects1.length = 0;
gdjs.Death_32SceneCode.GDStory_9595SignObjects2.length = 0;
gdjs.Death_32SceneCode.GDStory_9595SignObjects3.length = 0;
gdjs.Death_32SceneCode.GDSign_9595TextObjects1.length = 0;
gdjs.Death_32SceneCode.GDSign_9595TextObjects2.length = 0;
gdjs.Death_32SceneCode.GDSign_9595TextObjects3.length = 0;
gdjs.Death_32SceneCode.GDPause_9595menuObjects1.length = 0;
gdjs.Death_32SceneCode.GDPause_9595menuObjects2.length = 0;
gdjs.Death_32SceneCode.GDPause_9595menuObjects3.length = 0;
gdjs.Death_32SceneCode.GDNewSpriteObjects1.length = 0;
gdjs.Death_32SceneCode.GDNewSpriteObjects2.length = 0;
gdjs.Death_32SceneCode.GDNewSpriteObjects3.length = 0;
gdjs.Death_32SceneCode.GDNewSprite2Objects1.length = 0;
gdjs.Death_32SceneCode.GDNewSprite2Objects2.length = 0;
gdjs.Death_32SceneCode.GDNewSprite2Objects3.length = 0;
gdjs.Death_32SceneCode.GDScoreObjects1.length = 0;
gdjs.Death_32SceneCode.GDScoreObjects2.length = 0;
gdjs.Death_32SceneCode.GDScoreObjects3.length = 0;


return;

}

gdjs['Death_32SceneCode'] = gdjs.Death_32SceneCode;
