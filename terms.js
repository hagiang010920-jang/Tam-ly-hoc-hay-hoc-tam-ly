// Bảng thuật ngữ Anh - Việt. Mỗi dòng: tiếng Anh (các cách viết ngăn bằng |) ; tiếng Việt ; mã sách ; trang ; g
// Không có "g": chính cuốn sách đó ghi cả hai thứ tiếng. Có "g": sách chỉ có từ tiếng Việt, phần tiếng Anh do trang ghép (chưa kiểm chứng).
// Một từ có nhiều dòng = các sách dịch khác nhau. Dòng đứng trước là cách trang chọn sẵn.
REFS.TC = ['DSM-5 tiếng Việt','Bệnh viện 103, Bộ môn Tâm thần và Tâm lý y học, <i>Tiêu chuẩn chẩn đoán các rối loạn tâm thần theo DSM-5</i>, tài liệu sử dụng nội bộ, Hà Nội, 2015'];
REFS.HA = ['Lê Thị Minh Hà','Lê Thị Minh Hà, <i>Tâm bệnh học trẻ em</i> (số trang theo bản PDF)'];
const TERMS_RAW = `
intellectual disability|intellectual disabilities;rối loạn phát triển trí tuệ;TC;3
language disorder;rối loạn ngôn ngữ;TC;3
attention-deficit/hyperactivity disorder|attention deficit hyperactivity disorder|attention-deficit hyperactivity disorder|ADHD;rối loạn tăng động/giảm chú ý;TC;6
attention-deficit/hyperactivity disorder|ADHD;tăng động giảm tập trung;HA;55
specific learning disorder;rối loạn học biệt định;TC;9
learning disorder;chứng rối loạn học tập;TO;531
developmental coordination disorder;rối loạn điều hòa phát triển;TC;9
stereotypic movement disorder;rối loạn vận động định hình;TC;10
provisional tic disorder;rối loạn tic nhất thời;TC;11
autism;tự kỷ;HA;44
autism spectrum disorder|autism spectrum disorders;rối loạn phổ tự kỷ;TO;536
pervasive developmental disorder;rối loạn phát triển lan tỏa;TO;536
developmental disability|developmental disabilities;rối loạn phát triển;HA;44
schizophrenia;tâm thần phân liệt;TO;542
schizotypal personality disorder;rối loạn nhân cách dạng phân liệt;TC;94
schizotypal personality disorder;nhân cách dạng phân liệt;TO;539
delusional disorder;rối loạn hoang tưởng;TC;14
brief psychotic disorder;rối loạn loạn thần ngắn;TC;14
schizophreniform disorder;rối loạn dạng phân liệt;TC;15
schizoaffective disorder;rối loạn cảm xúc phân liệt;TC;17
delusion;hoang tưởng;TO;542
hallucination;ảo giác;TO;542
visual hallucination;ảo giác thị giác;TO;542
catatonia;căng trương lực;TC;18
catatonia;chứng trương căng;TO;522
stupor;sững sờ;TC;18
catalepsy;giữ nguyên thế;TC;18
waxy flexibility;uốn sáp;TC;18
mutism;không nói;TC;18
negativism;phản ứng ngược;TC;18
posturing;tạo dáng;TC;18
mannerism;kiểu cách;TC;18
stereotypy;định hình;TC;18
echolalia;nhại lời;TC;18
echopraxia;nhại động tác;TC;19
grimacing;làm mặt nhăn;TC;19
neologism;từ ngữ mới;TO;534
eccentric;lập dị;TO;526
psychosis;loạn thần;SI;132
bipolar and related disorders;rối loạn lưỡng cực và các rối loạn liên quan;TC;19
bipolar I disorder;rối loạn lưỡng cực I;TC;19
bipolar disorder;rối loạn khí sắc lưỡng cực;TO;521
manic episode;giai đoạn hưng cảm;TC;19
mania;hưng phấn;TO;532
major depressive disorder;rối loạn trầm cảm chủ yếu;TC;39
major depressive episode;giai đoạn trầm cảm nặng;TO;532
persistent depressive disorder|dysthymia;rối loạn trầm cảm dai dẳng;TC;40
premenstrual dysphoric disorder;rối loạn cảm xúc tiền kinh nguyệt;TC;42
disruptive mood dysregulation disorder;rối loạn điều hòa khí sắc;TC;8
unipolar depression;trầm cảm đơn cực;TO;542
postpartum depression;trầm cảm sau khi sinh;TO;537
anaclitic depression;trầm cảm thiếu chỗ dựa;SI;125
melancholia;bệnh sầu uất;TO;533
mood;khí sắc;TO;534
mood;tâm trạng;DC;102;g
affect;trạng thái tình cảm;TO;519
distress;đau khổ;TC;18
distress;đau buồn;TO;20
separation anxiety disorder;rối loạn lo âu chia tách;TC;43
separation anxiety disorder;chứng lo sợ phân ly;TO;539
selective mutism;không nói chọn lọc;TC;44
specific phobia;ám ảnh sợ chuyên biệt;TC;45
specific phobia;ám ảnh sợ đặc hiệu;TO;540
social anxiety disorder;rối loạn lo âu xã hội;TC;45
social phobia;ám ảnh sợ xã hội;TC;45
panic disorder;rối loạn hoảng sợ;TC;46
panic attack;cơn hoảng sợ;TC;46;g
panic attack;cơn hốt hoảng;TO;536
agoraphobia;ám ảnh sợ khoảng trống;TC;48
generalized anxiety disorder|GAD;rối loạn lo âu lan tỏa;TC;49
school phobia;chứng sợ trường học;TO;539
obsessive-compulsive disorder|obsessive compulsive disorder|OCD;rối loạn ám ảnh cưỡng bức;TO;535
obsessive-compulsive and related disorders;rối loạn ám ảnh – cưỡng bức và các rối loạn liên quan;TC;52
obsession;nỗi ám ảnh;TO;535
body dysmorphic disorder;ám ảnh dị hình;TC;54
body dysmorphic disorder;rối loạn dị hình cơ thể;TC;17
hoarding disorder;rối loạn tích trữ;TC;54
trichotillomania|hair-pulling disorder;rối loạn nhổ tóc;TC;55
trichotillomania;chứng bứt tóc;TO;542
excoriation disorder|skin-picking disorder;rối loạn bóc da;TC;55
trauma- and stressor-related disorders;các rối loạn liên quan đến chấn thương và stress;TC;57
reactive attachment disorder;rối loạn phản ứng gắn bó;TC;57
disinhibited social engagement disorder;rối loạn gắn bó xã hội giải ức chế;TC;58
posttraumatic stress disorder|post-traumatic stress disorder|PTSD;rối loạn stress sau sang chấn;TC;59
acute stress disorder;rối loạn stress cấp;TC;67
adjustment disorder;rối loạn thích ứng;TC;68
flashback;cơn hồi nghiệm;SI;99
flashback;chứng hồi ức;TO;528
stressor;tác nhân gây stress;SL;224
dissociative disorder;rối loạn phân ly;TC;69
dissociative identity disorder;rối loạn xác định phân ly;TC;69
multiple personality disorder|dissociative identity disorder;rối loạn đa nhân cách;TO;534
dissociative amnesia;mất nhớ phân ly;TC;69
dissociative amnesia;chứng rối loạn tâm phân;TO;525
depersonalization;giải thể nhân cách;TC;47
derealization;giải thể thực tại;TC;69
somatic symptom disorder;rối loạn triệu chứng cơ thể;TC;69
hypochondriasis;ám ảnh nghi bệnh;TC;70
factitious disorder;rối loạn giả bệnh;TC;72
factitious disorder;đau giả hiệu;TO;527
malingering;bệnh giả đau;TO;532
feeding and eating disorders;rối loạn ăn và nuôi dưỡng;TC;74
pica;dị thực;TC;74
pica;ăn dở;SI;241
rumination disorder;rối loạn nhai lại;TC;74
avoidant/restrictive food intake disorder|ARFID;rối loạn trốn ăn/ăn ít;TC;74
anorexia nervosa;chán ăn tâm lý;TC;74
anorexia nervosa;bệnh chán ăn;TO;520
bulimia nervosa;ăn nhiều tâm lý;TC;74
bulimia nervosa;ăn uống vô độ;TO;522
binge-eating disorder|binge eating disorder;rối loạn ăn vô độ;TC;74
enuresis;đái dầm;TC;74
encopresis;ỉa đùn;TC;74
insomnia disorder;rối loạn mất ngủ;TC;74
insomnia;chứng khó ngủ;TO;530
hypersomnolence disorder;rối loạn ngủ nhiều;TC;75
narcolepsy;ngủ lịm;TC;76
narcolepsy;chứng ngủ mê thiếp;TO;534
central sleep apnea;ngủ ngạt trung ương;TC;77
circadian rhythm sleep-wake disorder;rối loạn nhịp thức ngủ trong ngày;TC;77
parasomnia;rối loạn cận giấc ngủ;TC;77
nightmare disorder;rối loạn ác mộng;TC;78
nightmare disorder;chứng ác mộng;TO;534
rapid eye movement sleep|REM sleep;giấc ngủ có vận động nhanh của mắt;SL;108
oppositional defiant disorder;rối loạn hành vi chống đối;TC;8
oppositional defiant disorder;chứng rối loạn chống đối;TO;535
intermittent explosive disorder;rối loạn bùng nổ từng cơn;TC;8
intermittent explosive disorder;rối loạn kiềm chế xung năng;TO;530
conduct disorder;rối loạn hành vi đạo đức;TC;39
conduct disorder;chứng rối loạn ứng xử;TO;523
pyromania;chứng cuồng phóng hỏa;TO;538
kleptomania;chứng ăn cắp vặt;TO;531
substance-related and addictive disorders;các rối loạn nghiện và các rối loạn liên quan đến chất;TC;80
alcohol use disorder;rối loạn sử dụng rượu;TC;80
alcohol intoxication;ngộ độc/say rượu;TC;81
alcohol withdrawal;trạng thái cai rượu;TC;82
opioid use disorder;rối loạn sử dụng opioid;TC;83
opioid withdrawal;trạng thái cai opioid;TC;85
addiction;sự nghiện ngập;TO;519
alcoholism;tính nghiện rượu;TO;519
pathological gambling;chứng nghiện cờ bạc;TO;536
drug tolerance;sự lờn thuốc;TO;541
neurocognitive disorder;rối loạn thần kinh – nhận thức;TC;86
major neurocognitive disorder;rối loạn thần kinh – nhận thức chủ yếu;TC;86
mild neurocognitive disorder;rối loạn nhẹ thần kinh – nhận thức;TC;87
dementia;chứng mất trí;TO;525
delirium;trạng thái mê sảng;TO;524
amnesia;chứng quên;TO;520
dyslexia;chứng rối loạn đọc hiểu;TO;526
stutter|stuttering;nói lắp;TO;541
ataxia;thất điều;TC;92
myoclonus;giật cơ;TC;92
encephalitis;viêm não;TO;526
meningitis;viêm màng não;TO;533
hydrocephalus;não úng thủy;TO;529
convulsion;co giật;TO;524
paranoid personality disorder;rối loạn nhân cách paranoid;TC;93
paranoid personality disorder;nhân cách dạng hoang tưởng;TO;536
antisocial personality disorder;rối loạn nhân cách chống đối xã hội;TC;95
antisocial personality disorder|sociopathy;nhân cách dạng chống đối xã hội;TO;540
borderline personality disorder;rối loạn nhân cách ranh giới;TC;96
histrionic personality disorder;rối loạn nhân cách kịch tính;TC;96
narcissistic personality disorder;rối loạn nhân cách tự yêu mình;TC;97
narcissistic personality disorder;nhân cách dạng ái kỷ;TO;534
avoidant personality disorder;rối loạn nhân cách né tránh;TC;98
dependent personality disorder;nhân cách lệ thuộc;TO;525
gender identity disorder;rối loạn bản sắc giới tính;TO;528
paraphilia;chứng loạn dục;TO;536
homosexuality;đồng tính luyến ái;TO;529
antipsychotic drug|antipsychotic|neuroleptic drug;thuốc chống loạn thần;TO;534
antidepressant drug|antidepressant;thuốc chống trầm cảm;TO;520
antianxiety drug|anxiolytic;thuốc giảm lo âu;TO;520
mood stabilizer;thuốc ổn định khí sắc;TO;534
psychopathology;tâm bệnh học;TO;538
prognosis;tiên lượng;TO;537
predisposition;thiên hướng;TO;537
predisposition;tố bẩm;TO;537
deviance;lệch lạc;TO;20
dysfunction;mất năng lực;TO;20
conscious;ý thức;TO;524
preconscious;tiềm thức;TO;537
unconscious;vô thức;DC;24;g
drive;sự thôi thúc;TO;526
impulse;xung động;TO;530
impulse;xung năng;TO;530
instinct;bản năng;TO;530
Thanatos;bản năng hủy diệt;TO;541
Eros;bản năng sinh tồn;TO;541
determinism;tính đặt định;TO;525
dualism;thuyết nhị nguyên;TO;526
object relations theory;thuyết đối tượng liên hệ;TO;535
sublimation;thăng hoa;SI;341
projection;phóng chiếu;SI;341
displacement;chuyển di;SI;338
transference;chuyển dịch;SI;338
transference;chuyển di;RO;55
cathexis;đầu tư;SI;339
conversion;chuyển dạng;SI;338
fantasy|phantasy|fantasies;huyễn tưởng;SI;339
acting out;manh động;SI;341
censorship;kiểm duyệt;SI;340
symbolism;dấu hiệu tượng trưng;SI;338
defense mechanism|defence mechanism;cơ chế phòng vệ;DK;15;g
the id;Cái Nó;DK;14;g
ego;Cái Tôi;DK;14;g
superego;Siêu Tôi;DK;14;g
learned helplessness;lý thuyết tập nhiễm;TO;531
classical conditioning;điều kiện hoá cổ điển;DK;16;g
operant conditioning;điều kiện hoá tạo tác;DK;17;g
operant conditioning;tạo điều kiện tác dụng;RO;32
negative reinforcement;củng cố tiêu cực;DK;17;g
cognitive-behavioral therapy|cognitive behavioral therapy|cognitive behavior therapy|CBT;liệu pháp nhận thức – hành vi;HA;41
hypnotherapy;liệu pháp thôi miên;TO;529
flooding;liệu pháp tràn ngập;SI;305
reciprocal inhibition;ức chế qua lại;SI;301
progressive relaxation;thư giãn tuần tiến;SI;309
autogenic training;rèn luyện tự sinh;SI;309
mental imagery;hình ảnh tâm thần;SI;308
insight;sự thấu hiểu;SI;316
group therapy;liệu pháp nhóm;SI;321
multiple family therapy;liệu pháp nhiều nhóm gia đình;SI;321
social network therapy;liệu pháp mạng lưới xã hội;SI;321
meditation;thiền;TO;533
congruence;trung thực;RO;44
acceptance;ưng nhận;RO;115
empathic understanding;hiểu biết thấu cảm;RO;115
empathy;thấu cảm;RO;115;g
frame of reference;khung nhận thức;RO;135
encounter group;nhóm gặp gỡ;RO;2
socialization;xã hội hóa;RO;21
humanistic psychology;thuyết nhân bản;DK;18;g
ideal self;cái tôi lý tưởng;DK;18;g
self-awareness;tự ý thức;DC;24;g
self-efficacy;niềm tin về tính hiệu quả của bản thân;NG;143
self-fulfilling prophecy;lời tiên tri tự ứng nghiệm;DK;37;g
anchoring;thiên kiến neo bám;DK;21;g
bandwagon effect;hiệu ứng đoàn tàu;DK;21;g
culture;văn hoá;TO;524
sociology;xã hội học;TO;540
hypothesis|hypotheses;giả thuyết;TO;529
cohort study|cohort studies;nghiên cứu thuần tập;SI;23
cross-sectional study|cross-sectional studies;nghiên cứu cắt ngang;SI;23
retrospective study|retrospective studies;nghiên cứu hồi cứu;SI;23
prospective study|prospective studies;nghiên cứu tiến cứu;SI;23
clinical trial;nghiên cứu thử lâm sàng;SI;23
matching;so nghiệm;SI;23
psychometrics|psychometry;đo lường tâm lý;CD;4
psychological test;trắc nghiệm tâm lý;CD;6;g
aptitude test;test năng khiếu;SI;61
nosology;phân loại bệnh;SI;52
nosography;mô tả bệnh;SI;52
nomenclature;danh pháp;SI;71
reliability;độ tin cậy;DC;7;g
validity;độ hiệu lực;DC;7;g
introspection;tự quan sát;DC;5;g
experiment;thực nghiệm;DC;6;g
cognitive psychology;tâm lý học nhận thức;DK;20;g
genetic epistemology;tri thức luận phát triển;SI;33
scheme;sơ cấu;SI;36
mental operation;thao tác;SI;35;g
object permanence|object permanency;lưu giữ hình ảnh của vật;SI;36
animism;vạn vật hữu linh;SI;38
nervous system;hệ thần kinh;TO;536;g
central nervous system;hệ thống thần kinh trung ương;TO;523
sympathetic nervous system;hệ thần kinh giao cảm;TO;541
parasympathetic nervous system;hệ thần kinh đối giao cảm;TO;536
neurotransmitter;chất dẫn truyền thần kinh;TO;534
neuron;tế bào thần kinh;SL;54
axon;sợi trục;SL;57
dendrite;sợi nhánh;SL;65
synapse;khớp thần kinh;DK;28;g
neocortex;vỏ não mới;SL;55
paleocortex;vỏ não cổ;SL;54
prefrontal cortex;vùng trán trước;SL;62;g
frontal lobe;thuỳ trán;DK;26;g
parietal lobe;thuỳ đỉnh;DK;26;g
temporal lobe;thuỳ thái dương;DK;26;g
occipital lobe;thuỳ chẩm;DK;26;g
Broca's area;vùng Broca;DK;27;g
Wernicke's area;vùng Wernicke;DK;27;g
amygdala;hạch hạnh nhân;DK;26;g
amygdala;phức hợp hạnh nhân;SL;64
hippocampus;hồi hải mã;SL;64
hypothalamus;vùng dưới đồi;SL;64
fornix;vòm não;SL;64
cingulate gyrus;hồi đai;SL;64;g
electroencephalogram|EEG;điện não đồ;SL;104
homeostasis;cân bằng nội môi;SL;225
imprinting;in vết;SL;178
integration;tích hợp;SL;10
reflex|reflexes;phản xạ;SL;22
behavior|behaviour;hành vi;XH;1;g
behavior|behaviour;tập tính;SL;230
attention;chú ý;SL;248
divided attention;phân phối chú ý;DC;28;g
sensation;cảm giác;DC;56;g
perception;tri giác;DC;64;g
absolute threshold;ngưỡng cảm giác;DC;61;g
sensory adaptation;thích ứng cảm giác;DC;62;g
apperception;tổng giác;DC;71;g
habituation;sự quen;SL;252
learning;học tập;SL;252
thinking;tư duy;DC;72;g
imagination;tưởng tượng;DC;80;g
generalization;khái quát hoá;DC;77;g
memory|memories;trí nhớ;SL;255
short-term memory;trí nhớ ngắn hạn;SL;267;g
long-term memory;trí nhớ dài hạn;SL;267;g
long-term memory;ký ức dài hạn;TO;532
working memory;trí nhớ làm việc;DK;31;g
episodic memory;trí nhớ tình tiết;DK;31;g
episodic memory;ký ức thời điểm;TO;527
semantic memory;trí nhớ ngữ nghĩa;DK;31;g
procedural memory;trí nhớ thao tác;DK;31;g
declarative memory;trí nhớ biểu hiện;SL;258
nondeclarative memory;trí nhớ ẩn;SL;258
memory consolidation|consolidation;củng cố trí nhớ;SL;267
forgetting curve;đường cong quên;DC;93;g
emotion;cảm xúc;SL;236
emotion;xúc cảm;DC;101;g
motivation;động lực;SL;157
personality;nhân cách;DC;119;g
temperament;khí chất;DC;128;g
internalization;nhập tâm;DC;35;g
`;
// → [{e:[cách viết], v:[{vi,ref,pg,g}]}]
const TERMS = (() => { const out = [], at = new Map();
  for (const l of TERMS_RAW.trim().split('\n')) { const [en, vi, ref, pg, g] = l.split(';'), e = en.split('|'), k = e.map(x => x.toLowerCase());
    let t = k.map(x => at.get(x)).find(Boolean); if (!t) out.push(t = { e:[], v:[] });
    e.forEach(x => { if (!at.has(x.toLowerCase())) { t.e.push(x); at.set(x.toLowerCase(), t); } });
    t.v.push({ vi, ref, pg, g:!!g }); }
  return out.sort((a, b) => a.e[0].localeCompare(b.e[0], 'en', { sensitivity:'base' })); })();
