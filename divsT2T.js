"use strict"


// Create ObjByHash
  // Marking
// nUnchanged
// boCopyToTarget
// nDelete

// nCopyOnTarget
// nMoveOnTarget

// Copy of ObjByHash

  // Create result files
// copyToTarget
// copyOnTarget
// moveOnTarget




gThis.divTabT2TUsingHashCreator=function(el){
  var self=el
  el.clearVal=function(){
    //butDeleteNWriteRam.disable();
    butDeleteNWrite.disable().css({background:''})
    var title=undefined;
    aCategoryDelete.myText('-').prop({title});  aCopyOnTarget1.myText('-').prop({title})
    aMoveOnTarget.myText('-').prop({title});  aMoveOnTarget.myText('-').prop({title});  aMoveOnTargetNSetMTime.myText('-').prop({title}); aCategorySetMTime.myText('-').prop({title});
    aCopyToTarget.myText('-').prop({title});  aCopyOnTarget2.myText('-').prop({title});
    spanUnchanged.myText('-');
    
  }
  // nCopyToTarget, nCopyOnTarget2, nCopyOnTarget1, nMoveOnTarget, nDelete, nUnchanged
  el.setVal=function(syncT2T){
    this.syncT2T=syncT2T;

    //var {StrHov, objN, nExactTot}=syncT2T
    var {ObjFeedback, nExactTot, boChanged}=syncT2T
    var Key=['categoryDelete', 'copyOnTarget1', 'moveOnTarget', 'moveOnTargetNSetMTime', 'categorySetMTime', 'copyToTarget', 'copyOnTarget2']

    var But= {categoryDelete:aCategoryDelete, copyOnTarget1:aCopyOnTarget1, moveOnTarget:aMoveOnTarget, moveOnTargetNSetMTime:aMoveOnTargetNSetMTime, categorySetMTime:aCategorySetMTime, copyToTarget:aCopyToTarget, copyOnTarget2:aCopyOnTarget2}

    for(var key of Key){
      var objFeedback=ObjFeedback['obj'+ucfirst(key)];
      var {strHov, nFile, nS, nT}=objFeedback
      var but=But[key];
      var n=nFile??nT
      but.myText(n).prop({title:strHov});
    }

    butDeleteNWrite.enable(boChanged).css({background:boChanged?'var(--bg-red)':''})
    spanUnchanged.myText(nExactTot);
  }

  // nCopyToTarget, nCopyOnTarget2, nCopyOnTarget1, nMoveOnTarget, nDelete, nUnchanged
  var htmlHead=`
<tr><th></th> <th>n</th></tr>`

  var htmlBody=`
<tr><th>Deleted</th><td><a href="">-</a></td></tr>
<tr><th title="Copy files that already exists on the target">CopyOnTarget1</th><td><a href="">-</a></td></tr>
<tr><th title="Rename files">MoveOnTarget</th><td><a href="">-</a></td></tr>
<tr><th title="Rename files + set new mod-time">MoveOnTargetNSetMTime</th><td><a href="">-</a></td></tr>
<tr><th title="Set new mod-time">SetMTime</th><td><a href="">-</a></td></tr>
<tr><th>CopyToTarget</th><td><a href="">-</a></td></tr>
<tr><th title="Copy files from CopyToTarget">CopyOnTarget2</th><td><a href="">-</a></td></tr>
<tr><th>Unchanged</th><td><span>-</span></td></tr>`
//<tr><td></td><td> <button>Do actions</button></td></tr>
//<button>Delete</button> <button>Create</button>   <br/>(read fr files)
// Write Db
// Do Actions
// In case of interuption: Rsync-sync-command.
  var tHead=createElement('thead').myHtml(htmlHead);
  var tBody=createElement('tbody').myHtml(htmlBody).addClass('redWTitle');
  var table=createElement('table').myAppend(tHead, tBody).addClass('main');

  var [tHeadRA]=tHead.children
  var [,thN]=tHeadRA.children; thN.css({'text-align':'right'})
  var arrTR=[...tBody.children]
  var [trCategoryDelete, trCopyOnTarget1, trMoveOnTarget, trMoveOnTargetNSetMTime, trCategorySetMTime, trCopyToTarget, trCopyOnTarget2, trUnchanged]=arrTR; //trCatPrim1, , trDeleteNWrite

  arrTR.forEach(ele=>ele.children[1]?.css({'text-align':'right'})); 
  
  var [aCategoryDelete]=trCategoryDelete.querySelectorAll('a')
  var [aCopyOnTarget1]=trCopyOnTarget1.querySelectorAll('a')
  var [aMoveOnTarget]=trMoveOnTarget.querySelectorAll('a')
  var [aMoveOnTargetNSetMTime]=trMoveOnTargetNSetMTime.querySelectorAll('a')
  var [aCategorySetMTime]=trCategorySetMTime.querySelectorAll('a')
  var [aCopyToTarget]=trCopyToTarget.querySelectorAll('a')
  var [aCopyOnTarget2]=trCopyOnTarget2.querySelectorAll('a')
  var [spanUnchanged]=trUnchanged.querySelectorAll('a,span')
  //var [butDeleteNWrite]=trDeleteNWrite.querySelectorAll('button');
  var butDeleteNWrite=createElement('button').myText('Do actions');
  var butNonTransferActions=createElement('button').myText('Do non-transfer actions').prop({title:`Do all actions except those who rely on file-data being transfered (like over a slow network) to the target.`});
  var butWriteDb=createElement('button').myText('Write Db');
  var butDoTransferActions=createElement('button').myText('Do transfer actions').prop({title:`Do the actions that rely on file-data being transfered (like over a slow network) to the target:
CopyToTarget
CopyOnTarget2`});

  aCategoryDelete.on('click', makeOpenExtCB(PathT2THash.categoryDelete))
  aCopyOnTarget1.on('click', makeOpenExtCB(PathT2THash.copyOnTarget1))
  aMoveOnTarget.on('click', makeOpenExtCB(PathT2THash.moveOnTarget))
  aMoveOnTargetNSetMTime.on('click', makeOpenExtCB(PathT2THash.moveOnTargetNSetMTime))
  aCategorySetMTime.on('click', makeOpenExtCB(PathT2THash.categorySetMTime))
  aCopyToTarget.on('click', makeOpenExtCB(PathT2THash.copyToTarget))
  aCopyOnTarget2.on('click', makeOpenExtCB(PathT2THash.copyOnTarget2))


  butDeleteNWrite.css({'text-wrap':'pretty'}).on('click', async function(){
    this.disable().css({background:''})
    setMess('DeleteNWrite: Making changes...'); blanket.show();
    var [err]=await self.syncT2T.makeChanges();  if(err) {debugger; myConsole.error(err); resetMess(); blanket.hide(); return;}
    var strMess='DeleteNWrite: Done'; setMess(strMess); myConsole.printNL(strMess)
    var [err]=await relationTab.setTLastSync();  if(err) {debugger; myConsole.error(err); resetMess(); blanket.hide(); return;}
    blanket.hide();
  })

  var br=createElement('br')
  el.myAppend(table, butDeleteNWrite); 
  //el.myAppend(table, butDeleteNWrite, br.cloneNode(), butNonTransferActions, br.cloneNode(), butWriteDb, br.cloneNode(), butDoTransferActions, br.cloneNode());  //, butSetLastSync
  return el
}

/***********************************************
 *   divT2TUsingHashCreator
 **********************************************/
gThis.divT2TUsingHashCreator=function(el){

  el.setUp=function(){
  }

  el.clearVal=function(){
    divDbCoverageTest.clearVal()
    divFolderInfo.clearVal()
    divConflict.clearVal()
    //divAreaCatPrim1.clearVal();
    divTab.clearVal()
  }
  el.setVal=function(syncT2T){
    //var {catPrim1}=syncT2T;
    divFolderInfo.setVal(syncT2T)
    divConflict.setVal(syncT2T)
    //divAreaCatPrim1.setVal(catPrim1)
    divTab.setVal(syncT2T)
  }
  el.setUIBasedOnSetting=function(arg){
    var {objOptSource, objOptTarget, idSource, idTarget, labelSource, labelTarget, fiSourceDir, strHostTarget, fiTargetDbDir, flTargetDataDir, suffixFilterFirstT2T, boRemoteTarget}=arg;
    var {leafFilter}=objOptSource;

      // Set T2T-filter links
    var leafFilterFirstT2T=leafFilter+suffixFilterFirstT2T
    var title=fiSourceDir+charF+leafFilterFirstT2T, boSuf=suffixFilterFirstT2T!='';
    linkFilterFirstT2T.prop({title}).myText(leafFilterFirstT2T).toggleClass('disabled', !boSuf); //.attr({href:boDisabled?undefined:""});

    var boSub=flTargetDataDir!=''
    var fiTargetDataDir=boSub?fiTargetDbDir+charF+flTargetDataDir:fiTargetDbDir; 
    var strTargetDataDir=boRemoteTarget?`${strHostTarget}:${fiTargetDataDir}`:fiTargetDataDir
    var boClickable=!boRemoteTarget && boSub
    linkFolder.myText(strTargetDataDir).prop({title:strTargetDataDir}).toggleClass('disabled', !boClickable); //.toggle(boDataInSub);

  }

  var funT2T=async function(){
    //try{
    //var boSync=this===butSyncT2T
    var boSync=false
    var strMess=`Compare T2T ...`
    myConsole.clear(); el.clearVal(); setMess(strMess); blanket.show();
    var [err, argGeneral]=await getSelectedFrFileWExtra(); if(err) {debugger; myConsole.error(err); resetMess(); blanket.hide(); return;}
    var {objOptSource, suffixFilterFirstT2T}=argGeneral
    var {leafFilter, charFilterMethod}=objOptSource;


    var leafFilterFirst=leafFilter+suffixFilterFirstT2T

    var [err]=await funFilterFirstCheckExistance(argGeneral); if(err) {debugger; myConsole.error(err); resetMess(); blanket.hide(); return;}
    
    var arg={leafFilterFirst, charFilterMethod};
    copySome(arg, argGeneral, ["objOptSource", "objOptTarget", "fsSourceDir", "strHostTarget", "fsTargetDbDir", "flTargetDataDir", "fleTargetDataDir", "fsTargetDataDir"])
    var syncT2T=new SyncT2TUsingHash(arg);
    var [err, result]=await syncT2T.comparePre();   if(err) { myConsole.error(err); resetMess(); blanket.hide(); return; }
    var {objCoverage}=result, {boOK}=objCoverage
    divDbCoverageTest.setVal(objCoverage); if(!boOK) {  resetMess(); blanket.hide(); return; }

    var [err, result]=await syncT2T.compareByHash();   if(err) { myConsole.error(err); resetMess(); blanket.hide(); return; }


    //syncT2T.format(settings.leafDb)
    //var [err]=await syncT2T.writeToFile();   if(err) { myConsole.error(err); resetMess(); blanket.hide(); return; }

    el.setVal(syncT2T)
    if(!syncT2T.boChanged){
      var [err]=await relationTab.setTLastSync();  if(err) {debugger; myConsole.error(err); resetMess(); blanket.hide(); return;}
    }

    var strMess=`Compare tree to tree: Done`
    setMess(strMess); blanket.hide();
    //}catch(e){debugger }
  }

  
  var linkFolder=createElement('a').myText('(Folder)').prop({href:""}).on('click', methGoToTitle);
  var divFolder=createElement('div').myAppend(linkFolder).css({});
  var linkFilterFirstT2T=createElement('a').myText('filterFirst').prop({href:""}).on('click', methGoToTitle);
  var hT2T=createElement('b').myText('Tree to tree');
  var imgT2T=createElement('img').prop({src:`icons/buvtT2T.png`}).css({zoom:'1', 'vertical-align':'middle'}).prop({title:`Tree to tree:
Sync source tree (as selected by filter-files) to the target`});
  var divHead=createElement('div').myAppend(hT2T, ' ', imgT2T, ' ', linkFilterFirstT2T, divFolder).css({display:'flex', 'align-items':'center', 'column-gap':'3px', background:'var(--bg-color)', flex:"0 1", border:"solid 1px", 'flex-wrap':'wrap', position:'sticky', top:0}); //, hT2T, butWriteMTimeOnSource , butSyncT2T, butSyncT2TBrutal , opacity:0.8
  //imgTreeS, ` ${charRightArrow} `, imgTreeT,

  var funT2TPre, funT2THash
  var butCompareT2TPre=createElement('button').myAppend('Compare Pre').on('click', funT2TPre);
  var butCompareT2THash=createElement('button').myAppend('Compare Hash').on('click', funT2THash);
  var butCompareT2TWriteDb=createElement('button').myAppend('Write Db');
  var butCompareT2TRsync=createElement('button').myAppend('Rsync');
  var butCompareT2T=createElement('button').myAppend('Compare Pre + Hash').on('click', funT2T);
  var divCompare=createElement('div').myAppend(butCompareT2T)

  var divDbCoverageTest=divDbCoverageTestCreator(createElement('div'), makeOpenExtCB(PathSingleS.notInDb), makeOpenExtCB(PathSingleT.notInDb))
  var divFolderInfo=divFolderInfoCreator(createElement('div'), makeOpenExtCB(PathT2TPre.createdF), makeOpenExtCB(PathT2TPre.deletedF))
  var divConflict=divConflictCreator(createElement('div'), makeOpenExtCB(PathT2TPre.link), makeOpenExtCB(PathT2TPre.caseCollision), makeOpenExtCB(PathT2TPre.reservedChar), makeOpenExtCB(PathT2TPre.reservedCharF))
  

  // var divAreaCatPrim1=createElement('div').myHtml(`SM-Combos: `).hide();
  // divAreaCatPrimCreator(divAreaCatPrim1, makeOpenExtCB(PathT2THash.STMatch1_02), null, makeOpenExtCB(PathT2THash.STMatch1_12), makeOpenExtCB(PathT2THash.STMatch1_20), makeOpenExtCB(PathT2THash.STMatch1_21), makeOpenExtCB(PathT2THash.STMatch1_22));
  
  var divTab=divTabT2TUsingHashCreator(createElement('div'))
  var divRsync=createElement('div').myAppend(butCompareT2TWriteDb, butCompareT2TRsync)
  var gridW=createElement('div').myAppend(divRsync, divTab).css({display:'grid', 'grid-template-columns':'auto auto', 'column-gap':'3px','margin-top':'0px', 'margin-bottom':'0px'})
  el.myAppend(divHead, divCompare, divDbCoverageTest, divFolderInfo, divConflict, gridW); // divConsoleT2D, divConsoleT2T, divConsole, divAreaCatPrim1

  el.css({'text-align':'left', display:"flex","flex-direction":"column", width:"100%"}); //, height:"100%"
  return el
}

