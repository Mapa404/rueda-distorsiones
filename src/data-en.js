const HELP_HTML = `
  <p><strong>If you feel you can't go on or you're thinking about hurting yourself, you are not alone.</strong> You can call right now:</p>
  <ul>
    <li><a href="tel:135">135</a> · <span lang="es">Centro de Asistencia al Suicida</span>, free from Buenos Aires City and Greater Buenos Aires</li>
    <li><a href="tel:+541152751135">(011) 5275-1135</a> · the same service, from anywhere in Argentina</li>
    <li><a href="tel:08009990091">0800-999-0091</a> · National Mental Health Line (Argentina), free, 24 hours</li>
    <li><a href="tel:911">911</a> or the nearest emergency room · if there is immediate danger</li>
    <li>Outside Argentina: <a href="https://findahelpline.com" rel="noopener">findahelpline.com</a> lists free helplines in your country</li>
  </ul>`;

const CORES = {
  interpretacion:{
    name:"Interpretation", wl:["INTERPRE-","TATION"], color:"var(--interp)",
    def:"When you read reality in a personal or emotional way.",
    funcion:"Your mind tries to make quick sense of what's happening using what you feel and what you've lived before. The problem is that what you imagine or feel doesn't always match what is actually happening.",
    hacer:["Separate the facts from your interpretation: what exactly happened, and what did you add?","Look for evidence for and against before you reach a conclusion.","If you can, ask instead of assuming.","Come up with at least two other possible explanations."]
  },
  rigido:{
    name:"Rigid thinking", wl:["RIGID","THINKING"], color:"var(--rigido)",
    def:"When your mind needs absolute certainty.",
    funcion:"Thinking in black and white saves energy and feels like control, but it leaves out the grey areas, which is where almost everything happens.",
    hacer:["Look for the middle ground: what lies between all and nothing?","Swap «always» and «never» for «sometimes» or «this time».","Separate what you did from who you are.","Ask yourself which part depends on you and which part doesn't."]
  },
  amplificacion:{
    name:"Magnifying the negative", wl:["MAGNIFYING","THE NEGATIVE"], color:"var(--ampli)",
    def:"When your mind makes the danger or the problem bigger.",
    funcion:"Your mind tries to protect you by expecting the worst. But exaggerating the risk leaves you with more anxiety and fewer resources to face it.",
    hacer:["Put the problem on a scale: how serious is it from 1 to 10? And a year from now?","Think of the worst case, the best case and the most likely one.","Remember other times you imagined the worst and it didn't happen.","Focus on the next concrete step you can take."]
  },
  expectativas:{
    name:"Expectations and demands", wl:["EXPECTATIONS","AND DEMANDS"], color:"var(--expect)",
    def:"When you impose rules on yourself or expect things to be a certain way.",
    funcion:"Rules help you make sense of the world, but when they're rigid they turn into pressure and frustration, for you and for others.",
    hacer:["Swap «should» for «I'd like to» or «I'd prefer».","Ask yourself where that rule comes from and whether it still serves you.","Accept that not everything depends on merit or effort.","Be as flexible with yourself as you would be with someone you love."]
  },
  filtro:{
    name:"Reality filter", wl:["REALITY","FILTER"], color:"var(--filtro)",
    def:"When your mind focuses on part of the information and ignores the rest.",
    funcion:"Paying attention to what could go wrong helps you look after yourself. But if that's all you see, the picture you're left with is incomplete.",
    hacer:["Zoom out: what else happened besides that?","Also write down what went well, even if it seems small.","Ask yourself what someone on the outside would see.","Before predicting, look for concrete facts."]
  }
};

const WHEEL = [
  ["interpretacion",[
    ["Mind reading","You assume what other people think without checking.","They must dislike me, they think I'm the worst.","What evidence do I have that they think that? Did I ask?","I don't know what they think. They may be distracted or dealing with their own problems."],
    ["Personalization","You take responsibility for things that don't depend on you.","It must be my fault.","What else played a part? How much really depended on me?","There could be many causes. I own my part, not all of it."],
    ["Emotional reasoning","You treat what you feel as if it were a fact.","If I feel this way, it must be true.","Does what I feel prove it's true, or does it show that something matters to me?","I feel useless, but feeling it doesn't make me useless."]
  ]],
  ["rigido",[
    ["All-or-nothing thinking","You see situations in extremes, with no middle ground.","Either I do it perfectly or it's a failure.","What lies between perfect and failure?","It went partly well. I can improve what was missing."],
    ["False dilemma","You believe there are only two options and you have to pick one.","It's this or that, nothing else.","What other options are there? Could I combine both?","There are more paths than I can see right now. I can look for a third option."],
    ["Overgeneralization","You conclude that something negative will always happen again.","The same thing always happens to me.","Always? When didn't it happen?","It went wrong this time. That doesn't mean it always will."],
    ["Control fallacy","You believe you have total control over everything, or that nothing depends on you.","If something goes wrong, it's my fault.","Which part depends on me and which doesn't?","I can influence some things, not all of them."],
    ["Labeling","You define yourself by a mistake or a single trait and give yourself a label.","I'm a failure.","Does that label describe all of me, or one moment?","I got this wrong. It's something I did, not who I am."]
  ]],
  ["amplificacion",[
    ["Magnification","You exaggerate the negative and give it more weight than it has.","I got a bad grade, I'll never finish school.","How important will this be a year from now?","It's a low grade. I can study differently next time."],
    ["Catastrophizing","You expect the worst possible outcome, as if it were the most likely one.","If I go to the interview they won't hire me, and I'll end up on the street.","What is most likely to happen? And if the worst happens, how would I handle it?","They might not pick me. If that happens, I'll keep looking."]
  ]],
  ["expectativas",[
    ["Fallacy of fairness","You expect things to be fair and get upset when they aren't.","Why is this happening to me, when I'm so good at what I do?","What can I do with what happened, whether or not it's fair?","It's unfair and it hurts. I can also think about what I do next."],
    ["Shoulds","You impose rigid rules on how you and others should be or act.","I should be able to handle everything, always.","Who says I should? What happens if I can't?","I'd like to handle everything, but it's okay to ask for help."]
  ]],
  ["filtro",[
    ["Tunnel vision","You perceive only part of reality, as if you couldn't see the rest of what's happening.","This problem is all there is.","What else is going on in my life besides this?","This matters, but it isn't the only thing there is."],
    ["Minimization","You downplay the positive or your own achievements.","It was no big deal, it was the least I could do.","How would I value it if someone else had done it?","I did it and it took effort. I can give myself credit."],
    ["Selective abstraction","You focus on one negative detail and ignore everything else.","That one slide ruined the whole presentation.","What went well that I'm not looking at?","One slide failed. The rest of the presentation worked."],
    ["Fortune telling","You take for granted what will happen without any evidence.","I know tomorrow is going to be a bad day.","How do I know it will happen? What else could happen?","I don't know what tomorrow will be like. I can prepare for what depends on me."]
  ]]
];

const CTL = ["Mind reading","Personalization","Control fallacy","Catastrophizing","Fortune telling"];

const T = {
  result1:"result", resultN:"results",
  stopHead:"If it sweeps you along", stopText:"When the thought pushes you to react right now, pause with four steps.", stopLink:"Try the STOP technique",
  ctlHead:"In your control", ctlText:"Sorting what depends on you from what doesn't helps a lot with this distortion.", ctlLink:"See what's in your control",
  levels:["Distortion family","Distortion"],
  inside:", inside ", home:"Back to start", hub1:"What are", hub2:"you thinking?",
  start:"Getting started", introTitle:"What are you thinking?",
  introDef:"Your mind interprets reality all the time, and sometimes it takes shortcuts. This wheel helps you spot them and look at them from a little distance.",
  steps:["Think of something that keeps going round in your head and put it into words.","Choose which of these five families is closest to that thought.","Find the distortion, see how it sounds and try another way of thinking about it."],
  cores:"Distortion families", crumbs:"Location on the wheel", crumbHome:"Start", family:" · ",
  narrow:"Which one is closest to what you're thinking?", why:"Why it shows up", sounds:"How it sounds",
  question:"To question it", ask:"Ask yourself", alt:"Another way to think about it",
  todo:"What you can do", near:"Also in this family",
  care:"Everyone has these thoughts sometimes. If they're very frequent, cause you a lot of distress or hold you back, talking to a psychologist can help a lot.",
  none:"We couldn't find that on the wheel. Try another word or a phrase you tell yourself.", count:" distortions"
};
