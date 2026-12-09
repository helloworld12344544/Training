import React, { useEffect, useMemo, useState } from "react";
import { SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import { stoppaniExercises } from "./src/data/stoppani-exercises";
import { stoppaniExerciseNotes } from "./src/data/stoppani-exercise-notes";
import { stoppaniExerciseAnatomyDraft } from "./src/data/stoppani-exercise-anatomy";
import { anatomyMuscleById } from "./src/data/anatomy-muscles";

const C={bg:"#090B0F",panel:"#12161E",panel2:"#191F29",line:"#252D39",text:"#F4F6F8",muted:"#8792A2",dim:"#586273",lime:"#C8F169",limeSoft:"#26351B"};
type Tab="today"|"train"|"book"|"progress";
type SetRow={id:string;reps:string;weight:string;done:boolean};
type Exercise={id:string;name:string;muscles:string;sets:SetRow[]};
type SavedSession={id:string;title:string;date:string;completed:number;total:number};
const KEY="@muscle-map/workout-history-v1";
const plans=[{id:"upper",title:"Upper body strength",meta:"CHEST · BACK · SHOULDERS",time:"55 MIN"},{id:"lower",title:"Lower body foundation",meta:"LEGS · GLUTES · CORE",time:"50 MIN"},{id:"full",title:"Full body express",meta:"FULL BODY",time:"30 MIN"}];
const library=[{name:"Barbell bench press",muscles:"Chest · Triceps · Front delts"},{name:"Lat pulldown",muscles:"Lats · Biceps"},{name:"Seated cable row",muscles:"Mid back · Biceps"},{name:"Dumbbell shoulder press",muscles:"Shoulders · Triceps"},{name:"Goblet squat",muscles:"Quadriceps · Glutes"},{name:"Romanian deadlift",muscles:"Hamstrings · Glutes"},{name:"Plank",muscles:"Core"},{name:"Dumbbell biceps curl",muscles:"Biceps"}];
const id=()=>Math.random().toString(36).slice(2,9);
const exercise=(name:string,muscles:string):Exercise=>({id:id(),name,muscles,sets:[1,2,3].map(()=>({id:id(),reps:"10",weight:"",done:false}))});
function Eyebrow({children}:{children:React.ReactNode}){return <Text style={s.eyebrow}>{children}</Text>}
function Heading({title}:{title:string}){return <Text style={s.heading}>{title}</Text>}
function Button({title,onPress,secondary=false,disabled=false}:{title:string;onPress:()=>void;secondary?:boolean;disabled?:boolean}){return <TouchableOpacity disabled={disabled} onPress={onPress} style={[s.button,secondary&&s.buttonSecondary,disabled&&{opacity:.4}]}><Text style={[s.buttonText,secondary&&s.buttonTextSecondary]}>{title}</Text><Ionicons name="arrow-forward" size={17} color={secondary?C.text:C.bg}/></TouchableOpacity>}
function PlanCard({item,onPress}:{item:typeof plans[number];onPress:()=>void}){return <TouchableOpacity onPress={onPress} style={s.plan}><View style={s.planIcon}><Ionicons name="barbell-outline" size={21} color={C.lime}/></View><View style={{flex:1}}><Text style={s.planTitle}>{item.title}</Text><Text style={s.planMeta}>{item.meta} · {item.time}</Text></View><Ionicons name="chevron-forward" size={18} color={C.dim}/></TouchableOpacity>}

export default function App(){
 const [tab,setTab]=useState<Tab>("today");
 const [items,setItems]=useState<Exercise[]|null>(null);
 const [title,setTitle]=useState("My workout");
 const [history,setHistory]=useState<SavedSession[]>([]);
 const [catalog,setCatalog]=useState(false);
 const [seconds,setSeconds]=useState(60);
 const [running,setRunning]=useState(false);
 const [saved,setSaved]=useState(false);
 const [bookQuery,setBookQuery]=useState("");
 const [bookGroup,setBookGroup]=useState("Все");
 const [selectedBookExercise,setSelectedBookExercise]=useState<(typeof stoppaniExercises)[number]|null>(null);
 useEffect(()=>{AsyncStorage.getItem(KEY).then(v=>{if(v){try{setHistory(JSON.parse(v) as SavedSession[])}catch{setHistory([])}}}).catch(()=>{});},[]);
 useEffect(()=>{if(!running)return;const t=setInterval(()=>setSeconds(v=>{if(v<=1){setRunning(false);return 0}return v-1}),1000);return()=>clearInterval(t)},[running]);
 const completed=useMemo(()=>items?.reduce((n,e)=>n+e.sets.filter(x=>x.done).length,0)??0,[items]);
 const total=useMemo(()=>items?.reduce((n,e)=>n+e.sets.length,0)??0,[items]);
 const start=(key:string)=>{const list=key==="lower"?[exercise("Goblet squat","Quadriceps · Glutes"),exercise("Romanian deadlift","Hamstrings · Glutes"),exercise("Plank","Core")]:key==="full"?[exercise("Goblet squat","Quadriceps · Glutes"),exercise("Dumbbell shoulder press","Shoulders · Triceps"),exercise("Lat pulldown","Lats · Biceps")]:[exercise("Barbell bench press","Chest · Triceps · Front delts"),exercise("Lat pulldown","Lats · Biceps"),exercise("Dumbbell shoulder press","Shoulders · Triceps")];setItems(list);setTitle(plans.find(x=>x.id===key)?.title??"My workout");setCatalog(false);setSaved(false);setSeconds(60);setRunning(false)};
 const update=(eid:string,sid:string,patch:Partial<SetRow>)=>setItems(old=>old?.map(e=>e.id!==eid?e:{...e,sets:e.sets.map(x=>x.id===sid?{...x,...patch}:x)})??null);
 const add=(name:string,muscles:string)=>{setItems(old=>[...(old??[]),exercise(name,muscles)]);setCatalog(false)};
 const save=async()=>{if(!items?.length){Alert.alert("Add an exercise","Your workout needs at least one exercise.");return}const record={id:id(),title,date:new Date().toISOString(),completed,total};const next=[record,...history].slice(0,50);try{await AsyncStorage.setItem(KEY,JSON.stringify(next));setHistory(next);setSaved(true);Alert.alert("Workout saved","Your session has been added to training history.")}catch{Alert.alert("Could not save","Please try again.")}};
 const home=()=> <View>
  <View style={s.greeting}><View><Eyebrow>YOUR TRAINING SPACE</Eyebrow><Text style={s.greetTitle}>Let's get{"\n"}<Text style={s.lime}>stronger.</Text></Text></View><View style={s.avatar}><Ionicons name="person" size={21} color={C.lime}/></View></View>
  <View style={s.hero}><Eyebrow>READY WHEN YOU ARE · TODAY</Eyebrow><Text style={s.heroTitle}>Make every{"\n"}rep count.</Text><Text style={s.heroSub}>Train with purpose. Track what matters.</Text><TouchableOpacity onPress={()=>setTab("train")} style={s.heroAction}><Text style={s.heroActionText}>FIND A WORKOUT</Text><Ionicons name="arrow-forward" color={C.bg} size={17}/></TouchableOpacity></View>
  <Heading title="Your training"/><View style={s.stats}><View style={s.stat}><Text style={s.statValue}>{history.length}</Text><Text style={s.statLabel}>SAVED SESSIONS</Text></View><View style={s.stat}><Text style={s.statValue}>{history.reduce((n,x)=>n+x.completed,0)}</Text><Text style={s.statLabel}>SETS COMPLETED</Text></View></View>
  <Heading title="Start moving"/>{plans.map(x=><PlanCard key={x.id} item={x} onPress={()=>start(x.id)}/>)}<Button title="Build my own workout" secondary onPress={()=>{setItems([]);setTitle("My workout");setCatalog(true);setSaved(false)}}/>
 </View>;
 const train=()=> <View><Eyebrow>TRAINING LIBRARY</Eyebrow><Text style={s.pageTitle}>Choose your{"\n"}<Text style={s.lime}>next challenge.</Text></Text><Text style={s.sub}>Pick a session or build your own from the exercise library.</Text><Button title="Create my workout" onPress={()=>{setItems([]);setTitle("My workout");setCatalog(true);setSaved(false)}}/><Heading title="Training plans"/>{plans.map(x=><PlanCard key={x.id} item={x} onPress={()=>start(x.id)}/>)}</View>;
 const bookCatalogExercises=stoppaniExercises.filter(x=>!x.status.startsWith("duplicate_alias_pending_migration:"));
 const bookGroups=["Все",...Array.from(new Set(bookCatalogExercises.map(x=>x.group)))];
 const filteredBook=bookCatalogExercises.filter(x=>(bookGroup==="Все"||x.group===bookGroup)&&(!bookQuery.trim()||[x.name,x.group,x.category,x.equipment.join(" "),x.movementPattern].join(" ").toLowerCase().includes(bookQuery.trim().toLowerCase())));
 const book=()=> <View>
  <Eyebrow>LIBRARY · SOURCE: JIM STOPPANI</Eyebrow>
  <Text style={s.pageTitle}>The exercise{"\n"}<Text style={s.lime}>encyclopedia.</Text></Text>
  <Text style={s.sub}>Каталог упражнений из «Мышцы и сила. Большая энциклопедия», Эксмо, 2010. Это исследовательский индекс, а не утверждённые инструкции.</Text>
  <View style={s.bookStats}><Text style={s.bookCount}>{bookCatalogExercises.length}</Text><View style={{flex:1}}><Text style={s.planTitle}>УПРАЖНЕНИЙ В КАТАЛОГЕ</Text><Text style={s.muscles}>11 разделов · черновые данные</Text></View><Ionicons name="book" size={25} color={C.lime}/></View>
  {selectedBookExercise?<View style={s.exerciseCard}>
   <TouchableOpacity onPress={()=>setSelectedBookExercise(null)} style={s.back}><Ionicons name="arrow-back" size={18} color={C.lime}/><Text style={s.backText}>К КАТАЛОГУ</Text></TouchableOpacity>
   <Eyebrow>{selectedBookExercise.group.toUpperCase()} · СТР. {selectedBookExercise.page??"—"}</Eyebrow>
   <Text style={s.exerciseName}>{selectedBookExercise.name}</Text>
   <Text style={s.muscles}>{selectedBookExercise.category}</Text>
   <Heading title="Классификация (черновик)"/>
   <Text style={s.bookDetail}>Оборудование: {selectedBookExercise.equipment.join(", ")||"требует проверки"}</Text>
   <Text style={s.bookDetail}>Паттерн: {selectedBookExercise.movementPattern}</Text>
   <Text style={s.bookDetail}>Статус: {selectedBookExercise.status}</Text>
   <Text style={s.bookDetail}>Источник: Джим Стоппани, «Мышцы и сила. Большая энциклопедия», Эксмо, 2010. {selectedBookExercise.locator}</Text>
   {stoppaniExerciseNotes[selectedBookExercise.id]?<View style={s.sourceNotes}>
    <Eyebrow>ИЗ ИСТОЧНИКА · СТР. {stoppaniExerciseNotes[selectedBookExercise.id].sourcePage}</Eyebrow>
    <Text style={s.sourceStatus}>Текст страницы проверен · визуальная проверка ожидается</Text>
    <Heading title="Исходное положение"/>
    {stoppaniExerciseNotes[selectedBookExercise.id].setup.map((step,i)=><Text key={"setup"+i} style={s.bookDetail}>{i+1}. {step}</Text>)}
    <Heading title="Выполнение по книге"/>
    {stoppaniExerciseNotes[selectedBookExercise.id].execution.map((step,i)=><Text key={"exec"+i} style={s.bookDetail}>{i+1}. {step}</Text>)}
    {stoppaniExerciseNotes[selectedBookExercise.id].sourceContext?<Text style={s.bookDetail}>{stoppaniExerciseNotes[selectedBookExercise.id].sourceContext}</Text>:null}
    <Text style={s.bookWarning}>{stoppaniExerciseNotes[selectedBookExercise.id].reviewNote} Это изложение источника, не индивидуальная рекомендация.</Text>
   </View>:<Text style={s.bookWarning}>Для этого упражнения пока доступен только индекс. Техника, мышцы, суставы и безопасность требуют отдельной проверки по странице источника.</Text>}
   {stoppaniExerciseAnatomyDraft[selectedBookExercise.id]?<View style={s.sourceNotes}>
    <Eyebrow>АНАТОМИЧЕСКАЯ ГИПОТЕЗА · ЧЕРНОВИК</Eyebrow>
    <Heading title="Анатомические структуры"/>
    <Text style={s.bookDetail}>{[...new Set([...stoppaniExerciseAnatomyDraft[selectedBookExercise.id].primaryMuscleIds,...stoppaniExerciseAnatomyDraft[selectedBookExercise.id].secondaryMuscleIds,...stoppaniExerciseAnatomyDraft[selectedBookExercise.id].stabilizerMuscleIds])].map(mid=>anatomyMuscleById[mid]?.name).filter(Boolean).join(" · ") || "Структуры ещё не сопоставлены"}</Text>
    <Text style={s.bookWarning}>Названия привязаны к стабильным ID анатомической модели. Функциональные группы пока не являются отдельными мышцами; 3D-меши ещё не подключены.</Text>
    <Heading title="Основные мышцы"/>
    <Text style={s.bookDetail}>{stoppaniExerciseAnatomyDraft[selectedBookExercise.id].primary.join(" · ")}</Text>
    <Heading title="Вспомогательные мышцы"/>
    <Text style={s.bookDetail}>{stoppaniExerciseAnatomyDraft[selectedBookExercise.id].secondary.join(" · ")}</Text>
    <Heading title="Стабилизаторы"/>
    <Text style={s.bookDetail}>{stoppaniExerciseAnatomyDraft[selectedBookExercise.id].stabilizers.join(" · ")}</Text>
    <Heading title="Движения в суставах"/>
    {stoppaniExerciseAnatomyDraft[selectedBookExercise.id].jointActions.map((x,i)=><Text key={"joint"+i} style={s.bookDetail}>{x}</Text>)}
    <Heading title="Типы мышечной работы"/>
    <Text style={s.bookDetail}>{stoppaniExerciseAnatomyDraft[selectedBookExercise.id].contraction}</Text>
    <Text style={s.bookWarning}>Это предварительная анатомо-биомеханическая разметка MUSCLE MAP, а не утверждение из книги. Требует сверки по конкретной технике, амплитуде, хвату и экспертной проверки.</Text>
   </View>:null}
   <Button title="Создать тренировку с этим упражнением" onPress={()=>{setItems([exercise(selectedBookExercise.name,"Мышечные группы уточняются")]);setTitle(selectedBookExercise.name);setSelectedBookExercise(null);setTab("train");setSaved(false)}}/>
  </View>:<>
   <TextInput value={bookQuery} onChangeText={setBookQuery} placeholder="Поиск упражнения, группы или оборудования" placeholderTextColor={C.dim} style={s.bookSearch}/>
   <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{marginBottom:12}} contentContainerStyle={{gap:7}}>
    {bookGroups.map(g=><TouchableOpacity key={g} onPress={()=>setBookGroup(g)} style={[s.bookFilter,bookGroup===g&&s.bookFilterActive]}><Text style={[s.bookFilterText,bookGroup===g&&{color:C.bg}]}>{g}</Text></TouchableOpacity>)}
   </ScrollView>
   <Text style={s.muscles}>Найдено: {filteredBook.length} · названия сохранены по источнику</Text>
   {filteredBook.map(x=><TouchableOpacity key={x.id} onPress={()=>setSelectedBookExercise(x)} style={s.catalogRow}>
    <View style={s.bookNumber}><Text style={s.bookNumberText}>{x.page??"—"}</Text></View>
    <View style={{flex:1}}><Text style={s.exerciseName}>{x.name}</Text><Text style={s.muscles}>{x.group} · {x.category}</Text><Text style={s.bookMeta}>{x.equipment.join(" · ")||"Оборудование не определено"} · {x.status==="source_contents_checked_visual_review_pending"?"визуальная проверка ожидается":"черновик"}</Text></View>
    <Ionicons name="chevron-forward" color={C.dim} size={18}/>
   </TouchableOpacity>)}
  </>}
 </View>;
 const progress=()=> <View><Eyebrow>YOUR JOURNEY</Eyebrow><Text style={s.pageTitle}>Progress, not{"\n"}<Text style={s.lime}>perfection.</Text></Text><View style={s.progressCard}><Text style={s.statLabel}>SAVED WORKOUTS</Text><Text style={s.progressBig}>{history.length}</Text><Text style={s.sub}>Your saved sessions will appear here.</Text></View><Heading title="Recent sessions"/>{history.length===0?<Text style={s.empty}>No saved workouts yet. Your first session is waiting.</Text>:history.map(h=><View key={h.id} style={s.history}><View style={{flex:1}}><Text style={s.planTitle}>{h.title}</Text><Text style={s.planMeta}>{new Date(h.date).toLocaleDateString()} · {h.completed}/{h.total} SETS</Text></View><Ionicons name="checkmark-circle" color={C.lime} size={21}/></View>)}</View>;
 return <SafeAreaView style={s.safe}><StatusBar barStyle="light-content" backgroundColor={C.bg}/><View style={s.top}><View style={s.brandIcon}><Ionicons name="fitness" size={20} color={C.bg}/></View><View style={{flex:1}}><Text style={s.brand}>MUSCLE MAP</Text><Text style={s.brandSub}>TRAIN SMARTER</Text></View><Text style={s.beta}>BETA 0.2</Text></View>
 <ScrollView style={{flex:1}} contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
 {items!==null?<View>
  <TouchableOpacity onPress={()=>{setItems(null);setCatalog(false);setRunning(false)}} style={s.back}><Ionicons name="arrow-back" size={18} color={C.lime}/><Text style={s.backText}>BACK TO TRAINING</Text></TouchableOpacity>
  <Eyebrow>WORKOUT BUILDER</Eyebrow><Text style={s.pageTitle}>{title}</Text><Text style={s.sub}>Log your sets, adjust your load and rest between efforts.</Text>
  <View style={s.summary}><View><Text style={s.summaryNumber}>{completed}/{total}</Text><Text style={s.statLabel}>SETS COMPLETED</Text></View><View style={s.summaryTrack}><View style={[s.fill,{width:((total?completed/total*100:0)+"%") as `${number}%`}]}/></View></View>
  {items.map((e,i)=><View key={e.id} style={s.exerciseCard}><View style={s.exerciseHead}><View style={s.exerciseNum}><Text style={{color:C.lime,fontWeight:"900",fontSize:10}}>{String(i+1).padStart(2,"0")}</Text></View><View style={{flex:1}}><Text style={s.exerciseName}>{e.name}</Text><Text style={s.muscles}>{e.muscles}</Text></View><TouchableOpacity onPress={()=>setItems(old=>old?.filter(x=>x.id!==e.id)??null)}><Ionicons name="trash-outline" color={C.dim} size={18}/></TouchableOpacity></View>
   <View style={s.tableHead}><Text style={{width:35}}>SET</Text><Text style={{flex:1}}>KG</Text><Text style={{flex:1}}>REPS</Text><Text style={{width:38,textAlign:"right"}}>DONE</Text></View>
   {e.sets.map((x,j)=><View key={x.id} style={[s.setRow,x.done&&s.setDone]}><Text style={s.setIndex}>{j+1}</Text><TextInput value={x.weight} onChangeText={v=>update(e.id,x.id,{weight:v.replace(/[^0-9.]/g,"")})} keyboardType="decimal-pad" placeholder="—" placeholderTextColor={C.dim} style={s.input}/><TextInput value={x.reps} onChangeText={v=>update(e.id,x.id,{reps:v.replace(/[^0-9]/g,"")})} keyboardType="number-pad" style={s.input}/><TouchableOpacity style={[s.check,x.done&&s.checked]} onPress={()=>{update(e.id,x.id,{done:!x.done});if(!x.done){setSeconds(60);setRunning(true)}}}><Ionicons name="checkmark" color={x.done?C.bg:C.dim} size={17}/></TouchableOpacity></View>)}
   <TouchableOpacity onPress={()=>setItems(old=>old?.map(z=>z.id!==e.id?z:{...z,sets:[...z.sets,{id:id(),reps:"10",weight:"",done:false}]})??null)} style={s.addSet}><Ionicons name="add" color={C.lime} size={16}/><Text style={s.addSetText}>ADD SET</Text></TouchableOpacity>
  </View>)}
  {catalog?<View style={s.catalog}><Heading title="Add an exercise"/>{library.map(x=><TouchableOpacity key={x.name} onPress={()=>add(x.name,x.muscles)} style={s.catalogRow}><View style={{flex:1}}><Text style={s.exerciseName}>{x.name}</Text><Text style={s.muscles}>{x.muscles}</Text></View><Ionicons name="add-circle-outline" color={C.lime} size={22}/></TouchableOpacity>)}</View>:<Button title="Add exercise" secondary onPress={()=>setCatalog(true)}/>}
  <View style={s.timer}><View style={{flex:1}}><Eyebrow>REST TIMER</Eyebrow><Text style={s.timerText}>{String(Math.floor(seconds/60)).padStart(2,"0")}:{String(seconds%60).padStart(2,"0")}</Text><Text style={s.muscles}>Recovery between sets</Text></View><TouchableOpacity onPress={()=>{setSeconds(60);setRunning(false)}} style={s.timerControl}><Ionicons name="refresh" color={C.text} size={17}/></TouchableOpacity><TouchableOpacity onPress={()=>setRunning(v=>!v)} style={s.timerPlay}><Ionicons name={running?"pause":"play"} color={C.bg} size={17}/></TouchableOpacity></View>
  <Button title={saved?"Saved to history":"Save workout"} disabled={saved||items.length===0} onPress={save}/>
 </View>:tab==="today"?home():tab==="train"?train():tab==="book"?book():progress()}
 <Text style={s.footer}>MUSCLE MAP · MOVE WITH PURPOSE</Text>
 </ScrollView>
 {items===null?<View style={s.tabs}>{([{id:"today",icon:"home-outline",label:"TODAY"},{id:"train",icon:"barbell-outline",label:"TRAIN"},{id:"book",icon:"book-outline",label:"BOOK"},{id:"progress",icon:"stats-chart-outline",label:"PROGRESS"}] as const).map(x=><TouchableOpacity key={x.id} onPress={()=>setTab(x.id)} style={s.tab}><Ionicons name={x.icon} size={20} color={tab===x.id?C.lime:C.dim}/><Text style={[s.tabText,tab===x.id&&{color:C.lime}]}>{x.label}</Text><View style={[s.indicator,tab===x.id&&{backgroundColor:C.lime}]}/></TouchableOpacity>)}</View>:null}
 </SafeAreaView>;
}
const s=StyleSheet.create({
 safe:{flex:1,backgroundColor:C.bg},sourceNotes:{backgroundColor:C.panel2,borderRadius:14,padding:13,marginTop:12},sourceStatus:{color:C.lime,fontSize:9,fontWeight:"800",marginBottom:8},bookStats:{flexDirection:"row",alignItems:"center",backgroundColor:C.panel,borderWidth:1,borderColor:C.line,borderRadius:16,padding:15,marginBottom:15,gap:13},bookCount:{color:C.lime,fontSize:30,fontWeight:"900"},bookSearch:{height:46,backgroundColor:C.panel,borderWidth:1,borderColor:C.line,borderRadius:13,paddingHorizontal:14,color:C.text,fontSize:12,marginBottom:12},bookFilter:{paddingHorizontal:12,paddingVertical:9,borderRadius:20,backgroundColor:C.panel,borderWidth:1,borderColor:C.line},bookFilterActive:{backgroundColor:C.lime,borderColor:C.lime},bookFilterText:{color:C.muted,fontSize:10,fontWeight:"800"},bookNumber:{minWidth:38,height:34,borderRadius:10,backgroundColor:C.limeSoft,alignItems:"center",justifyContent:"center",paddingHorizontal:5},bookNumberText:{color:C.lime,fontSize:10,fontWeight:"900"},bookMeta:{color:C.dim,fontSize:8,marginTop:5},bookDetail:{color:C.muted,fontSize:11,lineHeight:18,marginBottom:9},bookWarning:{color:"#D7C68B",fontSize:10,lineHeight:16,backgroundColor:"#282419",padding:12,borderRadius:11,marginTop:10},content:{paddingHorizontal:20,paddingTop:13,paddingBottom:30},
 top:{height:62,paddingHorizontal:21,flexDirection:"row",alignItems:"center",gap:11,borderBottomWidth:1,borderBottomColor:"#171C24"},brandIcon:{width:38,height:38,borderRadius:12,backgroundColor:C.lime,alignItems:"center",justifyContent:"center"},brand:{color:C.text,fontSize:13,fontWeight:"900",letterSpacing:2},brandSub:{color:C.dim,fontSize:8,fontWeight:"800",letterSpacing:1.7,marginTop:3},beta:{color:C.lime,backgroundColor:C.limeSoft,fontSize:8,fontWeight:"900",padding:7,borderRadius:8,overflow:"hidden"},
 eyebrow:{color:C.muted,fontSize:9,fontWeight:"800",letterSpacing:1.6,marginBottom:11},greeting:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",marginBottom:22},greetTitle:{color:C.text,fontSize:37,lineHeight:40,fontWeight:"900",letterSpacing:-1.5},lime:{color:C.lime},avatar:{width:43,height:43,borderRadius:15,backgroundColor:C.panel2,borderWidth:1,borderColor:C.line,alignItems:"center",justifyContent:"center"},
 hero:{backgroundColor:"#171E18",borderRadius:23,borderWidth:1,borderColor:"#35432B",padding:20,minHeight:230,marginBottom:26,justifyContent:"center"},heroTitle:{color:C.text,fontSize:35,lineHeight:38,fontWeight:"900",letterSpacing:-1,marginTop:12},heroSub:{color:"#A5B09F",fontSize:12,marginTop:9},heroAction:{height:43,alignSelf:"flex-start",paddingHorizontal:14,backgroundColor:C.lime,borderRadius:13,flexDirection:"row",alignItems:"center",gap:10,marginTop:22},heroActionText:{color:C.bg,fontSize:9,fontWeight:"900",letterSpacing:1},
 heading:{color:C.text,fontSize:18,fontWeight:"800",marginTop:12,marginBottom:13},stats:{flexDirection:"row",gap:10,marginBottom:20},stat:{flex:1,backgroundColor:C.panel,borderRadius:16,borderWidth:1,borderColor:C.line,padding:15},statValue:{color:C.text,fontSize:27,fontWeight:"900"},statLabel:{color:C.muted,fontSize:8,fontWeight:"900",letterSpacing:1.1,marginTop:5},
 plan:{flexDirection:"row",alignItems:"center",backgroundColor:C.panel,borderWidth:1,borderColor:C.line,borderRadius:17,padding:13,marginBottom:9,gap:12},planIcon:{width:43,height:43,borderRadius:13,backgroundColor:C.limeSoft,alignItems:"center",justifyContent:"center"},planTitle:{color:C.text,fontSize:13,fontWeight:"800"},planMeta:{color:C.muted,fontSize:8,fontWeight:"800",letterSpacing:.6,marginTop:5},
 button:{height:52,backgroundColor:C.lime,borderRadius:15,alignItems:"center",justifyContent:"center",flexDirection:"row",gap:10,marginTop:12},buttonSecondary:{backgroundColor:C.panel,borderWidth:1,borderColor:C.line},buttonText:{color:C.bg,fontSize:11,fontWeight:"900",letterSpacing:.6},buttonTextSecondary:{color:C.text},
 pageTitle:{color:C.text,fontSize:35,lineHeight:39,fontWeight:"900",letterSpacing:-1.2,marginBottom:9},sub:{color:C.muted,fontSize:11,lineHeight:18,marginBottom:19},
 tabs:{height:67,backgroundColor:"#0E1117",borderTopWidth:1,borderTopColor:"#202631",flexDirection:"row",paddingHorizontal:16},tab:{flex:1,alignItems:"center",justifyContent:"center",gap:4},tabText:{color:C.dim,fontSize:8,fontWeight:"900",letterSpacing:1},indicator:{position:"absolute",top:0,width:24,height:2,borderRadius:2},footer:{color:C.dim,fontSize:8,fontWeight:"900",letterSpacing:1.4,textAlign:"center",marginTop:27,marginBottom:8},
 back:{flexDirection:"row",alignItems:"center",gap:8,marginBottom:23},backText:{color:C.lime,fontSize:9,fontWeight:"900",letterSpacing:1.1},summary:{backgroundColor:C.panel,borderWidth:1,borderColor:C.line,borderRadius:16,padding:14,marginBottom:15,flexDirection:"row",alignItems:"center",gap:15},summaryNumber:{color:C.text,fontSize:22,fontWeight:"900"},summaryTrack:{flex:1,height:6,backgroundColor:C.panel2,borderRadius:5,overflow:"hidden"},fill:{height:6,backgroundColor:C.lime,borderRadius:5},
 exerciseCard:{backgroundColor:C.panel,borderWidth:1,borderColor:C.line,borderRadius:17,padding:13,marginBottom:12},exerciseHead:{flexDirection:"row",alignItems:"center",gap:10,marginBottom:14},exerciseNum:{width:32,height:32,borderRadius:10,backgroundColor:C.limeSoft,alignItems:"center",justifyContent:"center"},exerciseName:{color:C.text,fontSize:13,fontWeight:"800"},muscles:{color:C.muted,fontSize:9,marginTop:4},tableHead:{flexDirection:"row",alignItems:"center",paddingHorizontal:5,paddingBottom:7},setRow:{height:43,flexDirection:"row",alignItems:"center",paddingHorizontal:5,borderTopWidth:1,borderTopColor:"#202631",gap:7},setDone:{backgroundColor:"#172016"},setIndex:{width:28,color:C.muted,fontSize:11,fontWeight:"800"},input:{flex:1,height:33,backgroundColor:C.panel2,borderRadius:8,color:C.text,textAlign:"center",fontSize:12,padding:0,borderWidth:1,borderColor:C.line},check:{width:30,height:30,borderRadius:9,borderWidth:1,borderColor:C.line,alignItems:"center",justifyContent:"center"},checked:{backgroundColor:C.lime,borderColor:C.lime},addSet:{flexDirection:"row",alignItems:"center",gap:5,alignSelf:"flex-start",paddingTop:11},addSetText:{color:C.lime,fontSize:8,fontWeight:"900",letterSpacing:1},catalog:{backgroundColor:C.panel,borderWidth:1,borderColor:C.line,borderRadius:17,padding:13,marginTop:14},catalogRow:{flexDirection:"row",alignItems:"center",paddingVertical:12,borderTopWidth:1,borderTopColor:C.line},
 timer:{flexDirection:"row",alignItems:"center",backgroundColor:"#171E18",borderWidth:1,borderColor:"#35432B",borderRadius:17,padding:16,marginTop:18},timerText:{color:C.text,fontSize:29,fontWeight:"900",letterSpacing:1,marginTop:-4},timerControl:{width:39,height:39,borderRadius:13,backgroundColor:C.panel2,alignItems:"center",justifyContent:"center",marginRight:9},timerPlay:{width:39,height:39,borderRadius:13,backgroundColor:C.lime,alignItems:"center",justifyContent:"center"},
 progressCard:{backgroundColor:C.panel,borderWidth:1,borderColor:C.line,borderRadius:18,padding:18,marginBottom:20},progressBig:{color:C.lime,fontSize:48,fontWeight:"900"},history:{flexDirection:"row",alignItems:"center",padding:15,backgroundColor:C.panel,borderWidth:1,borderColor:C.line,borderRadius:15,marginBottom:9},empty:{color:C.muted,fontSize:12,lineHeight:19,backgroundColor:C.panel,padding:16,borderRadius:14}
});
