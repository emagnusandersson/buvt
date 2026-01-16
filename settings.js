
"use strict"


gThis.appname = "buvt"
gThis.appauthor = "Gavott"
gThis.boAskBeforeWrite=true


gThis.leafMyStorage='myStorage.json'
gThis.leafMyStorageMain='myStorageMain.json'
gThis.stemBuvtPyScript='buvtPyScript'

gThis.fsTmp="/tmp/buvt"
//gThis.fsTmpTarget=fsTmp+charF+"tmpTarget"
gThis.fsResultFolderDefault=fsTmp+charF+"result"

gThis.nShortListMax=10

//gThis.IntTDiv={'9':BigInt(1e0), '8':BigInt(1e1), '7':BigInt(1e2), '6':BigInt(1e3), '5':BigInt(1e4), '4':BigInt(1e5), '3':BigInt(1e6), '2':BigInt(1e7), '1':BigInt(1e8), '0':BigInt(1e9), 'd':BigInt(2e9)}
//gThis.KeyTRes=['9', '8', '7', '6', '5', '4', '3', '2', '1', '0', 'd']
gThis.KeyTRes=[]; gThis.IntTDiv={}   
for(var i=0;i<10;i++) {
  var strI=i.toString();
  KeyTRes[i]=strI
  IntTDiv[strI]=BigInt(Math.pow(10,9-i))
}
KeyTRes.push('d'); IntTDiv['d']=BigInt(2e9);

gThis.settings={
  leafDb:"buvtDb.txt", 
  charTRes:'9'
}
gThis.LeafFilter={b:".buvt-filter", r:".rsync-filter", R:".rsync-filter"};


  // Creating S_ and T_
var KeyD=[
  "hl", 
  "hlF", 
  "dbHashUniquenessPerSM",
  "hash", 
  "allTr",
  "allDb",
  "untouched",
  "renamed",
  "defragmented",
  "changed",
  //"reusedName",
  //"reusedId",
  "createdProt",
  "deletedProt",
  "created",
  "deleted",
  "1T1",
  //"1T1Relation",
  //"1T1RelationCustom",
  // "STMatch1_02",
  // "STMatch1_12",
  // "STMatch1_20",
  // "STMatch1_21",
  // "STMatch1_22",
  "STMatch2_02",
  "STMatch2_12",
  "STMatch2_20",
  "STMatch2_21",
  "STMatch2_22",
  "STMatch2",
  "dbTmp"]


var KeyT2TPre=[
"link",
"caseCollision",
"reservedChar",
"reservedCharF",
"createdF",
"deletedF",] 

var KeyT2THash=[
"changed",
"created",
"deleted",
"renamed",
//"ancestor",
//"renamedAdditional",
// "STMatch1_02",
// "STMatch1_12",
// "STMatch1_20",
// "STMatch1_21",
// "STMatch1_22",
//"STMatch2_02",
//"STMatch2_12",
//"STMatch2_20",
//"STMatch2_21",
//"STMatch2_22",
//"STMatch3",
"copyToTarget",
"copyOnTarget1",
"copyOnTarget2",
"moveOnTarget",
"moveOnTargetNSetMTime",
"categoryDelete",
"categorySetMTime"] 

class MyTextFile{
  constructor(fsF, stem){
    var leaf=stem+'.txt', fsName=fsF+charF+leaf; extend(this,{leaf,fsName})
  }
}

var KeyParseNDump=[ "b", "r", "R"]


  // StemLoose: files that are written one at a time
var StemLoose=['rsyncTempFile', 'arg', 'emptyFolders', 'remoteFileLocally', 'tmp', 'hashCollisionKeep', 'hashCollisionUnify', 'hashCollisionUnifyToChange'];
// var StemHashMult=["hashMultSMConsistent", "hashMultSMNonConsistent"]
// var StemSMMult=["smMultHashConsistent", "collision1MToM"]

  // KeySingle: files that are written one at a time, but still devided into "S_" and "T_" version
var KeySingle=["hashMultSMNonConsistent", "collision1TM", "collisionMTM", "collision1MToM", "collision1T1_mult", "collisionMT1", 'hsmRevert', 'hsmToChange', 'smToChange', 'smReadOnly', 'notInDb']; //, 'smRevert', "hashMultSMConsistent", "smMultHashConsistent", 

gThis.calcFs=function(fsF){
  gThis.PathS={};  gThis.PathT={}
  for(let i=0;i<KeyD.length;i++){
    var key=KeyD[i];
    var stem='S_'+key, leaf=stem+'.txt', fsName=fsF+charF+leaf;    PathS[key]={fsName, leaf}
    var stem='T_'+key, leaf=stem+'.txt', fsName=fsF+charF+leaf;    PathT[key]={fsName, leaf}
  }
  gThis.PathT2TPre={}
  for(let i=0;i<KeyT2TPre.length;i++){
    var key=KeyT2TPre[i], stem='T2T_'+key, leaf=stem+'.txt', fsName=fsF+charF+leaf;   //stem=leaf.split('.')[0]
    PathT2TPre[key]={fsName, leaf}
  }
  gThis.PathT2THash={}
  for(let i=0;i<KeyT2THash.length;i++){
    var key=KeyT2THash[i], stem='T2T_'+key, leaf=stem+'.txt', fsName=fsF+charF+leaf;   //stem=leaf.split('.')[0]
    PathT2THash[key]={fsName, leaf}
  }
  gThis.PathParseNDump={}
  for(let i=0;i<KeyParseNDump.length;i++){
    var key=KeyParseNDump[i], stem='parseNDump_'+key, leaf=stem+'.txt', fsName=fsF+charF+leaf;   //stem=leaf.split('.')[0]
    PathParseNDump[key]={fsName, leaf}
  }
  gThis.PathLoose={};  for(let i=0;i<StemLoose.length;i++){ var stem=StemLoose[i];  PathLoose[stem]=new MyTextFile(fsF, stem); }
  //gThis.PathHashMult={};  for(let i=0;i<StemHashMult.length;i++){ var stem=StemHashMult[i];  PathHashMult[stem]=new MyTextFile(fsF, stem); }
  //gThis.PathSMMult={};  for(let i=0;i<StemSMMult.length;i++){ var stem=StemSMMult[i];  PathSMMult[stem]=new MyTextFile(fsF, stem); }

  // gThis.pathHashMultSMConsistent=new MyTextFile(fsF, 'hashMultSMConsistent');
  // gThis.pathHashMultSMNonConsistent=new MyTextFile(fsF, 'hashMultSMNonConsistent');
  // gThis.pathSMMultHashConsistent=new MyTextFile(fsF, 'smMultHashConsistent');
  // gThis.pathSMMultHashNonConsistent=new MyTextFile(fsF, 'collision1MToM');
  // gThis.pathHSMRevert=new MyTextFile(fsF, 'hsmRevert');
  // gThis.pathHSMToChange=new MyTextFile(fsF, 'hsmToChange');
  // gThis.pathSMToChange=new MyTextFile(fsF, 'smToChange');
  // gThis.pathSMRevert=new MyTextFile(fsF, 'smRevert');
  // gThis.pathSMReadOnly=new MyTextFile(fsF, 'smReadOnly');
  
  gThis.PathSingleS={}; gThis.PathSingleT={}
  for(let i=0;i<KeySingle.length;i++){
    var key=KeySingle[i];
    var stem='S_'+key, leaf=stem+'.txt', fsName=fsF+charF+leaf;    PathSingleS[key]={fsName, leaf}
    var stem='T_'+key, leaf=stem+'.txt', fsName=fsF+charF+leaf;    PathSingleT[key]={fsName, leaf}
  }

  //gThis.PathHashCollision={keep:new MyTextFile(fsF, 'hashCollisionKeep'), ref:new MyTextFile(fsF, 'hashCollisionRef')};
}


var strExist='✓', strNotExist='✗', strCurrent='✦'
//var strExist='Exist', strNotExist='Does not exist', strCurrent='✦'
