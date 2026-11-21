import React, { useState } from "react";
import {
  SafeAreaView, ScrollView, StatusBar, StyleSheet, Text,
  TouchableOpacity, View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const C = {
  bg: "#090B0F", panel: "#12161E", panel2: "#191F29", line: "#252D39",
  text: "#F4F6F8", muted: "#8792A2", dim: "#586273",
  lime: "#C8F169", limeSoft: "#26351B", orange: "#F2A66D",
};

type Tab = "today" | "train" | "progress";

const workouts = [
  { title: "Upper body strength", meta: "CHEST · BACK · SHOULDERS", time: "55 MIN", level: "INTERMEDIATE", icon: "barbell-outline" as const },
  { title: "Lower body foundation", meta: "LEGS · GLUTES · CORE", time: "50 MIN", level: "ALL LEVELS", icon: "fitness-outline" as const },
  { title: "Full body express", meta: "FULL BODY", time: "30 MIN", level: "ALL LEVELS", icon: "flash-outline" as const },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <Text style={s.eyebrow}>{children}</Text>;
}
function Heading({ title, right }: { title: string; right?: string }) {
  return <View style={s.heading}><Text style={s.h2}>{title}</Text>{right ? <Text style={s.link}>{right}</Text> : null}</View>;
}
function ActionButton({ title, onPress, secondary = false }: { title: string; onPress: () => void; secondary?: boolean }) {
  return <TouchableOpacity onPress={onPress} activeOpacity={0.82} style={[s.actionButton, secondary && s.actionSecondary]}><Text style={[s.actionText, secondary && s.actionTextSecondary]}>{title}</Text><Ionicons name="arrow-forward" size={17} color={secondary ? C.text : C.bg} /></TouchableOpacity>;
}
function WorkoutCard({ item, onPress }: { item: typeof workouts[number]; onPress: () => void }) {
  return <TouchableOpacity activeOpacity={0.82} onPress={onPress} style={s.workoutCard}>
    <View style={s.workoutIcon}><Ionicons name={item.icon} size={22} color={C.lime} /></View>
    <View style={s.workoutInfo}><Text style={s.workoutTitle}>{item.title}</Text><Text style={s.workoutMeta}>{item.meta}</Text><View style={s.pills}><Text style={s.pill}>{item.time}</Text><Text style={s.pill}>{item.level}</Text></View></View>
    <Ionicons name="chevron-forward" size={18} color={C.dim} />
  </TouchableOpacity>;
}

export default function App() {
  const [tab, setTab] = useState<Tab>("today");
  const [started, setStarted] = useState(false);
  const [selectedWorkout, setSelectedWorkout] = useState<string | null>(null);

  const openWorkout = (title: string) => setSelectedWorkout(title);
  const activeWorkout = workouts.find((w) => w.title === selectedWorkout);

  const renderToday = () => <View>
    <View style={s.greeting}><View><Eyebrow>MONDAY · YOUR TRAINING SPACE</Eyebrow><Text style={s.greetingTitle}>Let's get{ "\n" }<Text style={s.lime}>stronger.</Text></Text></View><View style={s.avatar}><Ionicons name="person" size={21} color={C.lime} /></View></View>
    <View style={s.hero}>
      <View style={s.heroTop}><View style={s.liveDot} /><Text style={s.heroEyebrow}>YOUR NEXT SESSION</Text><Text style={s.heroDuration}>55 MIN</Text></View>
      <Text style={s.heroTitle}>Upper body{ "\n" }strength</Text>
      <Text style={s.heroSub}>Build strength. Move with purpose.</Text>
      <View style={s.heroBottom}><View><Text style={s.heroSmall}>PLANNED FOCUS</Text><Text style={s.heroFocus}>Chest · Back · Shoulders</Text></View><TouchableOpacity onPress={() => openWorkout("Upper body strength")} style={s.playButton}><Ionicons name="play" size={18} color={C.bg} /></TouchableOpacity></View>
      <View pointerEvents="none" style={s.heroRing1}/><View pointerEvents="none" style={s.heroRing2}/>
    </View>
    <Heading title="Your activity" right="THIS WEEK" />
    <View style={s.statsRow}>
      <View style={s.statCard}><Text style={s.statValue}>03<Text style={s.statUnit}> / 4</Text></Text><Text style={s.statLabel}>WORKOUTS</Text><View style={s.progressTrack}><View style={[s.progressFill,{width:"75%"}]}/></View></View>
      <View style={s.statCard}><Text style={s.statValue}>2.5<Text style={s.statUnit}> h</Text></Text><Text style={s.statLabel}>TRAINING TIME</Text><View style={s.progressTrack}><View style={[s.progressFill,{width:"60%"}]}/></View></View>
    </View>
    <Heading title="Made for your goals" right="VIEW ALL" />
    <View style={s.goalRow}><View style={s.goalIcon}><Ionicons name="trending-up" size={19} color={C.lime}/></View><View style={{flex:1}}><Text style={s.goalTitle}>Build strength</Text><Text style={s.goalSub}>A balanced approach to getting stronger.</Text></View><Ionicons name="chevron-forward" size={18} color={C.dim}/></View>
    <ActionButton title="Explore training plans" onPress={() => setTab("train")} secondary />
  </View>;

  const renderTrain = () => <View>
    <Eyebrow>YOUR TRAINING LIBRARY</Eyebrow>
    <Text style={s.pageTitle}>Find your{ "\n" }<Text style={s.lime}>next challenge.</Text></Text>
    <Text style={s.pageSub}>Choose a session that fits your day, your energy and your goals.</Text>
    <View style={s.filterRow}><View style={s.filterActive}><Text style={s.filterActiveText}>ALL</Text></View><View style={s.filter}><Text style={s.filterText}>STRENGTH</Text></View><View style={s.filter}><Text style={s.filterText}>FULL BODY</Text></View></View>
    {workouts.map((item) => <WorkoutCard key={item.title} item={item} onPress={() => openWorkout(item.title)} />)}
    <View style={s.note}><Ionicons name="information-circle-outline" size={18} color={C.muted}/><Text style={s.noteText}>Sample sessions for the first prototype. Your personal plan and workout history will be added next.</Text></View>
  </View>;

  const renderProgress = () => <View>
    <Eyebrow>YOUR JOURNEY</Eyebrow>
    <Text style={s.pageTitle}>Progress, not{ "\n" }<Text style={s.lime}>perfection.</Text></Text>
    <Text style={s.pageSub}>A clear view of the habits that help you move forward.</Text>
    <View style={s.progressHero}><Text style={s.progressHeroLabel}>WEEKLY CONSISTENCY</Text><Text style={s.progressBig}>75<Text style={s.progressPercent}>%</Text></Text><View style={s.progressTrackLarge}><View style={[s.progressFill,{width:"75%"}]}/></View><Text style={s.progressHint}>3 of 4 planned sessions completed</Text></View>
    <Heading title="Your training rhythm" />
    <View style={s.days}>{["M","T","W","T","F","S","S"].map((d,i)=><View key={i} style={s.dayCol}><View style={[s.dayDot,i===0||i===1||i===3 ? s.dayDone : null]}>{i===0||i===1||i===3 ? <Ionicons name="checkmark" size={14} color={C.bg}/> : null}</View><Text style={s.dayLabel}>{d}</Text></View>)}</View>
    <View style={s.note}><Ionicons name="sparkles-outline" size={18} color={C.lime}/><Text style={s.noteText}>Progress insights will become personal once workout logging is connected.</Text></View>
  </View>;

  return <SafeAreaView style={s.safe}>
    <StatusBar barStyle="light-content" backgroundColor={C.bg}/>
    <View style={s.topbar}><View style={s.brandMark}><Ionicons name="fitness" size={20} color={C.bg}/></View><View style={{flex:1}}><Text style={s.brand}>MUSCLE MAP</Text><Text style={s.brandSub}>TRAIN SMARTER</Text></View><TouchableOpacity style={s.bell} onPress={() => setTab("progress")}><Ionicons name="stats-chart-outline" size={19} color={C.text}/></TouchableOpacity></View>
    <ScrollView style={s.scroll} contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
      {selectedWorkout && activeWorkout ? <View>
        <TouchableOpacity onPress={() => setSelectedWorkout(null)} style={s.back}><Ionicons name="arrow-back" size={18} color={C.lime}/><Text style={s.backText}>BACK TO {tab === "today" ? "TODAY" : "TRAINING"}</Text></TouchableOpacity>
        <Eyebrow>WORKOUT PREVIEW · SAMPLE</Eyebrow><Text style={s.pageTitle}>{activeWorkout.title}</Text><Text style={s.pageSub}>{activeWorkout.meta} · {activeWorkout.time}</Text>
        <View style={s.detailPanel}><Text style={s.detailTitle}>Session overview</Text><Text style={s.detailText}>A structured session with a warm-up, main exercises and a cool-down. Exercise selection and training loads will be personalized in a later version.</Text><View style={s.detailLine}/><Text style={s.detailTitle}>Before you begin</Text><Text style={s.detailText}>Choose loads you can control with good technique. Stop if you experience unusual pain and seek qualified guidance when needed.</Text></View>
        <ActionButton title={started ? "SESSION STARTED" : "Start workout"} onPress={() => setStarted(true)}/>
        {started ? <Text style={s.startedText}>Your demo session is active. Workout tracking is coming in the next milestone.</Text> : null}
      </View> : tab === "today" ? renderToday() : tab === "train" ? renderTrain() : renderProgress()}
      <Text style={s.footer}>MUSCLE MAP  ·  MOVE WITH PURPOSE</Text>
    </ScrollView>
    <View style={s.tabbar}>{([{id:"today",icon:"home-outline",label:"TODAY"},{id:"train",icon:"barbell-outline",label:"TRAIN"},{id:"progress",icon:"stats-chart-outline",label:"PROGRESS"}] as const).map((item)=><TouchableOpacity key={item.id} onPress={()=>{setSelectedWorkout(null);setTab(item.id);}} style={s.tabItem}><Ionicons name={item.icon} size={20} color={tab===item.id?C.lime:C.dim}/><Text style={[s.tabLabel,tab===item.id&&s.tabLabelActive]}>{item.label}</Text><View style={[s.tabIndicator,tab===item.id&&s.tabIndicatorActive]}/></TouchableOpacity>)}</View>
  </SafeAreaView>;
}

const s = StyleSheet.create({
  safe:{flex:1,backgroundColor:C.bg}, scroll:{flex:1}, content:{paddingHorizontal:21,paddingTop:12,paddingBottom:30},
  topbar:{height:62,paddingHorizontal:21,flexDirection:"row",alignItems:"center",gap:11,borderBottomWidth:1,borderBottomColor:"#171C24"},
  brandMark:{width:38,height:38,borderRadius:12,backgroundColor:C.lime,alignItems:"center",justifyContent:"center"},
  brand:{color:C.text,fontSize:13,fontWeight:"900",letterSpacing:2},brandSub:{color:C.dim,fontSize:8,fontWeight:"800",letterSpacing:1.7,marginTop:3},
  bell:{width:38,height:38,borderRadius:12,backgroundColor:C.panel,alignItems:"center",justifyContent:"center",borderWidth:1,borderColor:C.line},
  eyebrow:{color:C.muted,fontSize:9,fontWeight:"800",letterSpacing:1.7,marginBottom:12},
  greeting:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",marginBottom:23},
  greetingTitle:{color:C.text,fontSize:37,lineHeight:40,fontWeight:"900",letterSpacing:-1.5},lime:{color:C.lime},
  avatar:{width:43,height:43,borderRadius:15,backgroundColor:C.panel2,borderWidth:1,borderColor:C.line,alignItems:"center",justifyContent:"center"},
  hero:{backgroundColor:"#171E18",borderRadius:24,borderWidth:1,borderColor:"#35432B",padding:20,minHeight:250,marginBottom:29,overflow:"hidden"},
  heroTop:{flexDirection:"row",alignItems:"center",gap:8},liveDot:{width:7,height:7,borderRadius:4,backgroundColor:C.lime},heroEyebrow:{color:C.lime,fontSize:9,fontWeight:"900",letterSpacing:1.3,flex:1},heroDuration:{color:"#A7B39A",fontSize:9,fontWeight:"800",letterSpacing:1},
  heroTitle:{color:C.text,fontSize:32,lineHeight:35,fontWeight:"900",letterSpacing:-1,marginTop:22},heroSub:{color:"#A5B09F",fontSize:12,marginTop:9},
  heroBottom:{flexDirection:"row",alignItems:"flex-end",justifyContent:"space-between",marginTop:23},heroSmall:{color:"#839079",fontSize:8,fontWeight:"900",letterSpacing:1.4},heroFocus:{color:C.text,fontSize:12,fontWeight:"700",marginTop:6},
  playButton:{width:46,height:46,borderRadius:16,backgroundColor:C.lime,alignItems:"center",justifyContent:"center"},
  heroRing1:{position:"absolute",width:190,height:190,borderRadius:95,borderWidth:1,borderColor:"#2B3A27",right:-95,top:32},heroRing2:{position:"absolute",width:130,height:130,borderRadius:65,borderWidth:1,borderColor:"#34432D",right:-65,top:62},
  heading:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",marginBottom:13,marginTop:2},h2:{color:C.text,fontSize:18,fontWeight:"800",letterSpacing:-.4},link:{color:C.lime,fontSize:9,fontWeight:"900",letterSpacing:1.1},
  statsRow:{flexDirection:"row",gap:11,marginBottom:29},statCard:{flex:1,backgroundColor:C.panel,borderRadius:17,borderWidth:1,borderColor:C.line,padding:15},statValue:{color:C.text,fontSize:26,fontWeight:"900",letterSpacing:-1},statUnit:{color:C.muted,fontSize:14,fontWeight:"700"},statLabel:{color:C.muted,fontSize:8,fontWeight:"900",letterSpacing:1.2,marginTop:5,marginBottom:13},
  progressTrack:{height:4,backgroundColor:"#2A313D",borderRadius:4,overflow:"hidden"},progressFill:{height:4,backgroundColor:C.lime,borderRadius:4},
  goalRow:{flexDirection:"row",alignItems:"center",gap:12,backgroundColor:C.panel,borderWidth:1,borderColor:C.line,borderRadius:17,padding:14,marginBottom:14},goalIcon:{width:38,height:38,borderRadius:12,backgroundColor:C.limeSoft,alignItems:"center",justifyContent:"center"},goalTitle:{color:C.text,fontSize:13,fontWeight:"800"},goalSub:{color:C.muted,fontSize:10,marginTop:4},
  actionButton:{height:53,backgroundColor:C.lime,borderRadius:16,alignItems:"center",justifyContent:"center",flexDirection:"row",gap:10,marginTop:8},actionSecondary:{backgroundColor:C.panel,borderWidth:1,borderColor:C.line},actionText:{color:C.bg,fontSize:12,fontWeight:"900",letterSpacing:.6},actionTextSecondary:{color:C.text},
  pageTitle:{color:C.text,fontSize:36,lineHeight:39,fontWeight:"900",letterSpacing:-1.3,marginBottom:10},pageSub:{color:C.muted,fontSize:12,lineHeight:19,marginBottom:22,maxWidth:310},
  filterRow:{flexDirection:"row",gap:8,marginBottom:17},filterActive:{backgroundColor:C.lime,paddingHorizontal:15,paddingVertical:9,borderRadius:20},filterActiveText:{color:C.bg,fontSize:9,fontWeight:"900",letterSpacing:1},filter:{backgroundColor:C.panel,borderWidth:1,borderColor:C.line,paddingHorizontal:13,paddingVertical:9,borderRadius:20},filterText:{color:C.muted,fontSize:9,fontWeight:"800",letterSpacing:.7},
  workoutCard:{flexDirection:"row",alignItems:"center",backgroundColor:C.panel,borderWidth:1,borderColor:C.line,borderRadius:18,padding:14,marginBottom:10,gap:12},workoutIcon:{width:44,height:44,borderRadius:14,backgroundColor:C.limeSoft,alignItems:"center",justifyContent:"center"},workoutInfo:{flex:1},workoutTitle:{color:C.text,fontSize:13,fontWeight:"800"},workoutMeta:{color:C.muted,fontSize:8,fontWeight:"800",letterSpacing:1,marginTop:5},pills:{flexDirection:"row",gap:6,marginTop:9},pill:{color:"#A6AFBC",fontSize:8,fontWeight:"800",backgroundColor:C.panel2,paddingHorizontal:7,paddingVertical:4,borderRadius:5},
  note:{flexDirection:"row",gap:9,backgroundColor:C.panel,borderRadius:14,padding:13,marginTop:12,borderWidth:1,borderColor:C.line},noteText:{color:C.muted,fontSize:10,lineHeight:16,flex:1},
  progressHero:{backgroundColor:C.panel,borderWidth:1,borderColor:C.line,borderRadius:20,padding:19,marginBottom:25},progressHeroLabel:{color:C.muted,fontSize:9,fontWeight:"900",letterSpacing:1.3},progressBig:{color:C.text,fontSize:53,fontWeight:"900",letterSpacing:-2,marginTop:8},progressPercent:{color:C.lime,fontSize:25},progressTrackLarge:{height:7,backgroundColor:"#2A313D",borderRadius:5,overflow:"hidden",marginTop:8},progressHint:{color:C.muted,fontSize:10,marginTop:11},
  days:{flexDirection:"row",justifyContent:"space-between",backgroundColor:C.panel,borderWidth:1,borderColor:C.line,borderRadius:18,paddingVertical:17,paddingHorizontal:13},dayCol:{alignItems:"center",gap:9},dayDot:{width:27,height:27,borderRadius:10,backgroundColor:C.panel2,borderWidth:1,borderColor:C.line,alignItems:"center",justifyContent:"center"},dayDone:{backgroundColor:C.lime,borderColor:C.lime},dayLabel:{color:C.muted,fontSize:9,fontWeight:"800"},
  back:{flexDirection:"row",alignItems:"center",gap:8,marginBottom:25},backText:{color:C.lime,fontSize:9,fontWeight:"900",letterSpacing:1.1},detailPanel:{backgroundColor:C.panel,borderWidth:1,borderColor:C.line,borderRadius:18,padding:17,marginBottom:18},detailTitle:{color:C.text,fontSize:14,fontWeight:"800",marginBottom:8},detailText:{color:C.muted,fontSize:11,lineHeight:18},detailLine:{height:1,backgroundColor:C.line,marginVertical:16},startedText:{color:C.lime,fontSize:11,lineHeight:17,marginTop:13},
  footer:{color:C.dim,fontSize:8,fontWeight:"900",letterSpacing:1.6,textAlign:"center",marginTop:30,marginBottom:8},
  tabbar:{height:68,backgroundColor:"#0E1117",borderTopWidth:1,borderTopColor:"#202631",flexDirection:"row",paddingHorizontal:17},tabItem:{flex:1,alignItems:"center",justifyContent:"center",gap:4},tabLabel:{color:C.dim,fontSize:8,fontWeight:"900",letterSpacing:1},tabLabelActive:{color:C.lime},tabIndicator:{position:"absolute",top:0,width:24,height:2,borderRadius:2},tabIndicatorActive:{backgroundColor:C.lime},
});
