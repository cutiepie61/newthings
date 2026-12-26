// Medical Corner: short general lessons across many areas of medicine. General education, not a diagnosis.
window.WARDS = [
  ['Sugar and energy', 'Đường và năng lượng', ['med1', 'med2', 'med3']], ['Belly', 'Bụng', ['med4', 'med5']], ['Blood, heart and kidneys', 'Máu, tim và thận', ['med6', 'med7', 'med8']],
  ['Hormones and periods', 'Nội tiết và kinh nguyệt', ['med9', 'med10']], ['Head, ears and teeth', 'Đầu, tai và răng', ['med11', 'med12', 'med13']], ['Skin, back and breath', 'Da, lưng và hơi thở', ['med14', 'med15', 'med16']], ['Infections, medicine and doctors', 'Nhiễm trùng, thuốc và bác sĩ', ['med17', 'med18']]];
(window.LESSONS = window.LESSONS || []).push(String.raw`
@med1|What is sugar made of?|Đường cấu tạo từ gì?|sugar
s|The smallest sugars are single rings. Two of them, glucose and fructose, have exactly the same atoms: 6 carbon, 12 hydrogen, 6 oxygen. Only the arrangement differs.|Đường nhỏ nhất là những vòng đơn. Hai trong số đó, glucose và fructose, có y hệt số nguyên tử: 6 cacbon, 12 hydro, 6 oxy. Chỉ cách sắp xếp là khác.
s|Join one glucose and one fructose, and you get sucrose, the white sugar in your kitchen.|Nối một glucose với một fructose, bạn được sucrose, tức đường trắng trong bếp.
s|Join very many glucose rings in a chain and you get starch: rice, bread, potatoes. Your body cuts it back into glucose.|Nối rất nhiều vòng glucose thành chuỗi, bạn được tinh bột: cơm, bánh mì, khoai. Cơ thể cắt nó trở lại thành glucose.
s|Link the same glucose in another way and you get cellulose, a plant fiber. We cannot cut it, so it passes through and helps the belly move.|Cũng glucose ấy nhưng nối kiểu khác thì thành cellulose, một loại chất xơ thực vật. Ta không cắt được nó, nên nó đi thẳng qua và giúp ruột chuyển động.
v|glucose|glucose, đường glucose|The sugar that cells use most for energy|Loại đường tế bào dùng nhiều nhất để lấy năng lượng
v|starch|tinh bột|A long chain of glucose from plants|Chuỗi dài glucose từ thực vật
v|fiber|chất xơ|Plant material we cannot fully digest|Phần thực vật ta không tiêu hóa hết được
q|What is table sugar made of?|Đường trắng gồm những gì?|Glucose and fructose ~ Glucose và fructose|Only starch ~ Chỉ tinh bột|Salt and water ~ Muối và nước
q|Why does cellulose not give us energy?|Vì sao cellulose không cho ta năng lượng?|We cannot cut its links ~ Ta không cắt được mối nối của nó|It has no glucose ~ Nó không có glucose|It is a metal ~ Nó là kim loại
r|Which food today was a long chain of glucose?|Hôm nay món nào của bạn là một chuỗi dài glucose?
u|OpenStax Biology: carbohydrates|https://openstax.org/books/biology-2e/pages/3-2-carbohydrates

@med2|Is fructose harmful?|Fructose có hại không?
s|Nearly every cell can use glucose. Fructose goes mostly to the liver. When a lot arrives, the liver can turn some of it into fat.|Hầu như tế bào nào cũng dùng được glucose. Fructose thì chủ yếu đi tới gan. Khi nó tới quá nhiều, gan có thể biến một phần thành mỡ.
s|So is it poison? No. The dose matters. A review of 51 trials found that sugary drinks added on top of normal meals raised liver fat. Swapping fructose for the same calories from other foods showed no clear effect.|Vậy nó là thuốc độc? Không. Liều lượng mới quan trọng. Một tổng hợp 51 thử nghiệm thấy uống thêm nước ngọt ngoài bữa ăn thường ngày làm tăng mỡ gan. Còn khi thay các món khác bằng fructose với cùng lượng calo thì không thấy ảnh hưởng rõ.
s|The source matters too. Whole fruit brings fiber and water, and it is slow to eat. A bottle of soda goes down in minutes. Health advice is to cut added sugar, not fruit.|Nguồn cũng quan trọng. Trái cây nguyên quả có chất xơ và nước, lại ăn chậm. Một chai nước ngọt trôi xuống trong vài phút. Lời khuyên là giảm đường thêm vào, không phải bỏ trái cây.
s|High fructose corn syrup sounds scary, but it is about 55% fructose, and table sugar is 50%. They are close cousins.|Si-rô bắp giàu fructose nghe đáng sợ, nhưng nó có khoảng 55% fructose, còn đường trắng là 50%. Chúng gần như anh em.
v|fructose|fructose, đường trái cây|A simple sugar found in fruit, honey and added sugar|Loại đường đơn có trong trái cây, mật ong và đường thêm vào
v|fatty liver|gan nhiễm mỡ|Too much fat stored in the liver|Quá nhiều mỡ tích trong gan
v|added sugar|đường thêm vào|Sugar put into food or drinks|Đường được cho vào đồ ăn, thức uống
q|What did the trials suggest?|Các thử nghiệm gợi ý điều gì?|Extra sugary drinks raise liver fat ~ Uống thêm nước ngọt làm tăng mỡ gan|One apple harms the liver ~ Một quả táo hại gan|Glucose is not a sugar ~ Glucose không phải đường
q|Which is the better first step?|Bước đầu nào tốt hơn?|Fewer sugary drinks ~ Bớt nước ngọt|No more fruit ~ Bỏ hẳn trái cây|Only corn syrup ~ Chỉ dùng si-rô bắp
r|Where does added sugar hide in your usual day?|Đường thêm vào đang trốn ở đâu trong một ngày của bạn?
u|Nutrients 2022: review of 51 feeding trials|https://pmc.ncbi.nlm.nih.gov/articles/PMC9325155
u|Harvard Health: fructose, liver and heart|https://www.health.harvard.edu/heart-health/abundance-of-fructose-not-good-for-the-liver-heart

@med3|How diabetes begins quietly|Tiểu đường bắt đầu lặng lẽ thế nào
s|Insulin is a key that lets sugar move from the blood into cells. In type 2 diabetes the locks answer less and less. The body makes more keys, until it cannot keep up.|Insulin là chìa khóa đưa đường từ máu vào tế bào. Ở tiểu đường loại 2, ổ khóa ngày càng kém nhạy. Cơ thể làm thêm chìa, cho tới khi không theo kịp.
s|Eating sugar is not the only cause. Family history, age, weight, little movement and diabetes in pregnancy all count. Thin people can have it too.|Ăn đường không phải nguyên nhân duy nhất. Di truyền, tuổi, cân nặng, ít vận động và tiểu đường thai kỳ đều có vai trò. Người gầy cũng có thể mắc.
s|Type 1 is different: the immune system attacks the cells that make insulin. Diet and habits do not cause it.|Loại 1 thì khác: hệ miễn dịch tấn công tế bào làm ra insulin. Ăn uống hay thói quen không gây ra nó.
s|High blood sugar can harm eyes, kidneys, nerves and heart for years without a sign. More than 2 in 5 US adults have prediabetes. A simple blood test finds it, and at that stage, moving more and modest weight loss lower the risk.|Đường huyết cao có thể làm hại mắt, thận, thần kinh và tim nhiều năm mà không báo trước. Hơn 2 trên 5 người lớn ở Mỹ bị tiền tiểu đường. Một xét nghiệm máu đơn giản là biết, và ở giai đoạn này, vận động nhiều hơn và giảm cân vừa phải giúp hạ nguy cơ.
s|Get help soon for strong thirst, passing a lot of urine, blurry vision or weight loss without trying. With vomiting, deep fast breathing or confusion, it is an emergency.|Đi khám sớm nếu khát nhiều, đi tiểu nhiều, mắt mờ hoặc sụt cân không rõ lý do. Nếu kèm nôn, thở sâu và nhanh hoặc lú lẫn thì đó là cấp cứu.
v|insulin resistance|kháng insulin|When cells answer weakly to insulin|Khi tế bào đáp lại insulin yếu đi
v|prediabetes|tiền tiểu đường|Blood sugar above normal, not yet diabetes|Đường huyết cao hơn bình thường, chưa tới tiểu đường
v|autoimmune|tự miễn|When the immune system attacks the body itself|Khi hệ miễn dịch tấn công chính cơ thể
q|Can a thin person have type 2 diabetes?|Người gầy có thể bị tiểu đường loại 2 không?|Yes ~ Có|Never ~ Không bao giờ|Only in summer ~ Chỉ vào mùa hè
q|How do most people learn they have prediabetes?|Người ta thường biết mình bị tiền tiểu đường bằng cách nào?|A blood test ~ Xét nghiệm máu|A rash ~ Nổi ban|Looking in the mirror ~ Soi gương
r|Does anyone in your family have diabetes? Would you like to ask?|Trong gia đình bạn có ai bị tiểu đường không? Bạn có muốn hỏi không?
u|CDC: type 2 diabetes|https://www.cdc.gov/diabetes/about/about-type-2-diabetes.html
u|CDC: prediabetes|https://www.cdc.gov/diabetes/prevention-type-2/truth-about-prediabetes.html
u|CDC: type 1 diabetes|https://cdc.gov/diabetes/about/about-type-1-diabetes.html

@med4|IBS: a belly that is too sensitive|IBS: chiếc bụng quá nhạy cảm
s|Irritable bowel syndrome means repeated belly pain together with a change in bowel habits. About 12 in 100 people in the US have it, women more often.|Hội chứng ruột kích thích là đau bụng lặp lại kèm thay đổi thói quen đi vệ sinh. Khoảng 12 trên 100 người ở Mỹ mắc, phụ nữ nhiều hơn.
s|Tests usually look normal, yet the pain is real. The gut and the brain talk all day, and in IBS that line is extra sensitive. Stress, an old stomach infection or certain foods can turn it up.|Xét nghiệm thường bình thường, nhưng cơn đau là thật. Ruột và não trò chuyện cả ngày, và ở người IBS đường dây ấy quá nhạy. Căng thẳng, một lần nhiễm trùng ruột trước đó hay vài món ăn có thể vặn nó to lên.
s|What helps differs from person to person: regular meals, sleep, movement, more soluble fiber added slowly, and calming therapies. A low FODMAP diet can help, but only for a few weeks, then foods come back one by one. A dietitian makes this safer.|Điều giúp được thì mỗi người mỗi khác: ăn đúng bữa, ngủ, vận động, tăng chất xơ hòa tan từ từ, và các liệu pháp làm dịu. Chế độ ít FODMAP có thể giúp, nhưng chỉ vài tuần, rồi thêm lại từng món. Có chuyên gia dinh dưỡng thì an toàn hơn.
s|These signs do not fit IBS alone, so see a doctor: blood in the stool or black stool, weight loss without trying, anemia, fever, or pain that wakes you at night.|Những dấu hiệu này không chỉ là IBS, hãy đi khám: phân có máu hoặc phân đen, sụt cân không rõ lý do, thiếu máu, sốt, hoặc đau làm bạn thức giấc ban đêm.
v|bowel|ruột|The long tube that finishes digestion|Ống dài hoàn tất việc tiêu hóa
v|bloating|đầy hơi, chướng bụng|A tight, swollen feeling in the belly|Cảm giác căng, phình trong bụng
v|trigger|yếu tố kích hoạt|Something that starts a symptom|Điều làm triệu chứng xuất hiện
q|Tests are normal. Is the pain imagined?|Xét nghiệm bình thường. Cơn đau có phải tưởng tượng?|No, the pain is real ~ Không, đau là thật|Yes, always ~ Đúng, luôn luôn|Only on Mondays ~ Chỉ vào thứ Hai
q|Which sign needs a doctor soon?|Dấu hiệu nào cần đi khám sớm?|Blood in the stool ~ Phân có máu|Gas after beans ~ Đầy hơi sau khi ăn đậu|Feeling full after dinner ~ No sau bữa tối
r|When does a belly tend to complain: after certain foods, or before stressful days?|Bụng hay lên tiếng khi nào: sau món nào đó, hay trước ngày căng thẳng?
u|NIDDK: irritable bowel syndrome|https://www.niddk.nih.gov/health-information/digestive-diseases/irritable-bowel-syndrome/all-content
u|Vail Health Foundation: understanding IBS|https://vailhealthfoundation.org/news/ibs-awareness-month-understanding-the-symptoms-causes-and-treatment/

@med5|When it is not "just the stomach"|Khi không chỉ là "đau bao tử"
s|Many different problems feel like the same belly ache. Lactose intolerance means too little of the enzyme that cuts milk sugar. It is uncomfortable, not dangerous.|Nhiều bệnh khác nhau lại cho cùng một kiểu đau bụng. Không dung nạp lactose là thiếu enzyme cắt đường sữa. Khó chịu, nhưng không nguy hiểm.
s|Celiac disease is an immune reaction to gluten that harms the small bowel. Get tested before you stop eating gluten, because stopping early can hide it from the test.|Bệnh celiac là phản ứng miễn dịch với gluten làm tổn thương ruột non. Hãy xét nghiệm trước khi bỏ gluten, vì bỏ sớm có thể làm xét nghiệm không thấy bệnh.
s|Crohn's disease and ulcerative colitis are lasting inflammation of the gut. They often begin in young people and need a doctor's care.|Bệnh Crohn và viêm loét đại tràng là viêm ruột kéo dài. Chúng hay bắt đầu ở người trẻ và cần bác sĩ theo dõi.
s|Colon cancer under 50 is still uncommon, but it is rising. A US study named four early signs: belly pain, rectal bleeding, diarrhea and iron deficiency anemia. One sign usually means something milder. If it stays, get it checked, whatever your age.|Ung thư đại tràng dưới 50 tuổi vẫn ít gặp, nhưng đang tăng. Một nghiên cứu ở Mỹ nêu bốn dấu hiệu sớm: đau bụng, chảy máu trực tràng, tiêu chảy và thiếu máu do thiếu sắt. Một dấu hiệu thường là do chuyện nhẹ hơn. Nếu nó kéo dài, hãy đi khám, dù bạn bao nhiêu tuổi.
v|intolerance|không dung nạp|When the body handles a food badly|Khi cơ thể xử lý kém một món ăn
v|gluten|gluten|A protein in wheat, barley and rye|Chất đạm trong lúa mì, lúa mạch và lúa mạch đen
v|colon|đại tràng, ruột già|The large bowel|Phần ruột lớn
q|When should you test for celiac disease?|Nên xét nghiệm celiac khi nào?|Before stopping gluten ~ Trước khi bỏ gluten|After a year without gluten ~ Sau một năm bỏ gluten|Never ~ Không bao giờ
q|You are 24 and see blood in the stool for weeks. What now?|Bạn 24 tuổi và thấy máu trong phân nhiều tuần. Làm gì?|See a doctor ~ Đi khám|Wait until 50 ~ Chờ tới 50 tuổi|Only drink tea ~ Chỉ uống trà
r|Which small sign do people around you tend to explain away?|Người quanh bạn hay bỏ qua dấu hiệu nhỏ nào?
u|NIDDK: testing for celiac disease|https://www.niddk.nih.gov/health-information/digestive-diseases/celiac-disease/diagnosis
u|National Cancer Institute: warning signs in younger people|https://www.cancer.gov/news-events/cancer-currents-blog/2023/colorectal-cancer-young-people-warning-signs

@med6|Tired? It may be iron|Mệt hoài? Có thể là thiếu sắt
s|Iron helps red blood cells carry oxygen. When it runs low, you can feel tired, dizzy, cold or foggy, and lose more hair. Many people just blame a busy life.|Sắt giúp hồng cầu chở oxy. Khi cạn sắt, bạn có thể mệt, chóng mặt, lạnh tay chân, đầu óc lơ mơ và rụng tóc nhiều hơn. Nhiều người chỉ đổ lỗi cho cuộc sống bận rộn.
s|In a US study of 3,490 girls and women aged 12 to 21, almost 4 in 10 had low iron stores. Only about 6 in 100 already had anemia.|Trong một nghiên cứu ở Mỹ với 3.490 bạn nữ từ 12 đến 21 tuổi, gần 4 trên 10 có kho sắt thấp. Chỉ khoảng 6 trên 100 đã thiếu máu.
s|That gap matters. A routine blood count can look normal while the store, called ferritin, is nearly empty. You often have to ask for that test.|Khoảng cách đó đáng chú ý. Công thức máu thông thường có thể bình thường trong khi kho sắt, gọi là ferritin, gần cạn. Thường bạn phải hỏi thì mới được làm xét nghiệm này.
s|Common reasons are heavy periods, a diet low in iron, pregnancy, or slow bleeding in the gut. Find the reason first. Too much iron is harmful, so take pills only after a test.|Lý do hay gặp là kinh nguyệt nhiều, ăn ít sắt, mang thai, hoặc chảy máu rỉ rả trong ruột. Hãy tìm lý do trước. Thừa sắt cũng có hại, nên chỉ uống viên sắt sau khi xét nghiệm.
v|anemia|thiếu máu|Too few healthy red blood cells|Quá ít hồng cầu khỏe mạnh
v|ferritin|ferritin, kho sắt|A protein that stores iron|Chất đạm cất giữ sắt
v|fatigue|mệt mỏi kéo dài|Tiredness that rest does not fix|Mệt mà nghỉ vẫn không hết
q|Which test shows the iron store?|Xét nghiệm nào cho biết kho sắt?|Ferritin ~ Ferritin|A hearing test ~ Đo thính lực|An eye test ~ Đo mắt
q|What should come before iron pills?|Trước khi uống viên sắt nên làm gì?|A test and a reason ~ Xét nghiệm và tìm lý do|Double the dose ~ Uống gấp đôi|Nothing ~ Không cần gì
r|How long has "I am just tired" been your answer?|Câu "mình chỉ hơi mệt" đã là câu trả lời của bạn bao lâu rồi?
u|Michigan Medicine: iron in teens and young women|https://medschool.umich.edu/health-lab/study-suggests-need-iron-tests-teen-girls-young-women
u|UCLA Health: why low iron is overlooked|https://www.uclahealth.org/news/article/why-iron-deficiency-women-often-overlooked-and-how-recognize

@med7|The quiet number in your arm|Con số lặng lẽ trên cánh tay
s|High blood pressure usually has no symptoms at all. The only way to know is to measure it.|Huyết áp cao thường không có triệu chứng nào. Cách duy nhất để biết là đo.
s|Young people have it too. In a US survey, about 3 in 10 adults aged 18 to 39 with high blood pressure did not know.|Người trẻ cũng mắc. Trong một khảo sát ở Mỹ, khoảng 3 trên 10 người từ 18 đến 39 tuổi bị huyết áp cao mà không biết.
s|In the US, normal is below 120 over 80, and high begins at 130 over 80. One reading is not a diagnosis: coffee, stress or a rush can lift it. Sit quietly for five minutes and measure on different days.|Ở Mỹ, bình thường là dưới 120/80, và cao bắt đầu từ 130/80. Đo một lần chưa phải chẩn đoán: cà phê, căng thẳng hay vội vàng có thể làm nó tăng. Ngồi yên năm phút và đo vào nhiều ngày khác nhau.
s|Salt, alcohol, smoking or vaping, little movement and family history raise it. A reading above 180 over 120 with chest pain, trouble breathing, weakness or trouble speaking means call emergency services.|Muối, rượu, thuốc lá hay vape, ít vận động và di truyền làm nó tăng. Nếu trên 180/120 kèm đau ngực, khó thở, yếu người hoặc khó nói, hãy gọi cấp cứu.
v|hypertension|tăng huyết áp|The medical word for high blood pressure|Từ y khoa của huyết áp cao
v|reading|chỉ số đo|The number a device shows|Con số máy đo hiện ra
v|risk factor|yếu tố nguy cơ|Something that makes a disease more likely|Điều làm bệnh dễ xảy ra hơn
q|How do you find high blood pressure?|Làm sao phát hiện huyết áp cao?|By measuring it ~ Bằng cách đo|By waiting for pain ~ Chờ tới khi đau|By eye color ~ Nhìn màu mắt
q|One high reading after running upstairs means what?|Một lần đo cao sau khi chạy lên cầu thang nghĩa là gì?|Rest and measure again ~ Nghỉ rồi đo lại|You are surely ill ~ Chắc chắn bị bệnh|The arm is broken ~ Gãy tay
r|When was your blood pressure last measured?|Lần cuối bạn đo huyết áp là khi nào?
u|CDC: about high blood pressure|https://www.cdc.gov/high-blood-pressure/about/index.html
u|CDC: people who do not know they have it|https://www.cdc.gov/nchs/products/databriefs/db278.htm

@med8|Kidneys, bladder and burning|Thận, bàng quang và cảm giác rát
s|Two kidneys filter your blood all day and send the waste out as urine. When they weaken, they rarely complain. As many as 9 in 10 adults with chronic kidney disease in the US do not know.|Hai quả thận lọc máu cả ngày và đưa chất thải ra theo nước tiểu. Khi yếu đi, chúng hiếm khi lên tiếng. Ở Mỹ, có tới 9 trên 10 người lớn mắc bệnh thận mạn mà không biết.
s|Diabetes and high blood pressure are the main causes. A blood test and a urine test can find it early.|Tiểu đường và huyết áp cao là nguyên nhân chính. Xét nghiệm máu và nước tiểu có thể phát hiện sớm.
s|A bladder infection is louder: burning, needing to go again and again, pressure low in the belly. Women get it more because the tube is short. It is common, and it says nothing about being clean.|Nhiễm trùng bàng quang thì ồn hơn: rát, mắc tiểu liên tục, nặng bụng dưới. Phụ nữ hay bị hơn vì đường tiểu ngắn. Chuyện này phổ biến, và không nói lên điều gì về việc sạch hay bẩn.
s|Fever, chills, back or side pain, or vomiting can mean the infection has reached the kidneys. Get care the same day. Do not use old antibiotics from a drawer.|Sốt, ớn lạnh, đau lưng hay đau hông, hoặc nôn có thể là nhiễm trùng đã lên thận. Hãy đi khám ngay trong ngày. Đừng dùng thuốc kháng sinh cũ trong ngăn kéo.
v|bladder|bàng quang|The bag that holds urine|Túi chứa nước tiểu
v|urine|nước tiểu|Liquid waste made by the kidneys|Chất thải lỏng do thận tạo ra
v|infection|nhiễm trùng|Germs growing where they should not|Vi trùng phát triển ở nơi không nên có
q|Burning when passing urine, plus fever and back pain?|Tiểu rát kèm sốt và đau lưng?|Get care today ~ Đi khám ngay hôm nay|Wait a month ~ Chờ một tháng|Take someone else's pills ~ Uống thuốc của người khác
q|What are the main causes of kidney disease?|Nguyên nhân chính gây bệnh thận là gì?|Diabetes and high blood pressure ~ Tiểu đường và huyết áp cao|Cold water ~ Nước lạnh|Reading at night ~ Đọc sách ban đêm
r|Which body signal do you put off because it feels embarrassing?|Tín hiệu nào của cơ thể bạn hay trì hoãn vì ngại?
u|CDC: chronic kidney disease|https://www.cdc.gov/kidney-disease/about/index.html
u|CDC: urinary tract infection|https://www.cdc.gov/uti/about/index.html

@med9|The thyroid: a small thermostat|Tuyến giáp: chiếc điều nhiệt nhỏ
s|The thyroid is a small gland shaped like a butterfly, low in the front of your neck. Its hormones set the speed of the body.|Tuyến giáp là tuyến nhỏ hình con bướm, nằm thấp phía trước cổ. Hormone của nó chỉnh tốc độ của cơ thể.
s|Too slow: tired, cold, dry skin, constipation, heavier periods, low mood. About 5 in 100 Americans over 12 have this, often mildly.|Quá chậm: mệt, sợ lạnh, da khô, táo bón, kinh nhiều hơn, tâm trạng thấp. Khoảng 5 trên 100 người Mỹ từ 12 tuổi trở lên bị vậy, thường là nhẹ.
s|Too fast: a racing heart, sweating, shaking hands, weight loss, worry. People may call it stress for months.|Quá nhanh: tim đập nhanh, đổ mồ hôi, run tay, sụt cân, bồn chồn. Có khi người ta gọi nó là căng thẳng suốt nhiều tháng.
s|These feelings have many causes, so guessing does not work. A blood test does. The usual cause of a slow thyroid is Hashimoto's disease, and a daily hormone pill can usually control it well.|Những cảm giác này có nhiều nguyên nhân, nên đoán mò không ăn thua. Xét nghiệm máu thì được. Nguyên nhân thường gặp của tuyến giáp chậm là bệnh Hashimoto, và một viên hormone mỗi ngày thường kiểm soát tốt.
v|gland|tuyến|An organ that makes hormones or fluids|Cơ quan tạo hormone hoặc chất dịch
v|metabolism|sự trao đổi chất|How the body turns food into energy|Cách cơ thể biến thức ăn thành năng lượng
v|constipation|táo bón|Hard or rare bowel movements|Đi tiêu khó hoặc ít
q|What does the thyroid set?|Tuyến giáp chỉnh điều gì?|The speed of the body ~ Tốc độ của cơ thể|The color of the eyes ~ Màu mắt|The length of the legs ~ Chiều dài chân
q|You feel tired and cold. Is it surely the thyroid?|Bạn mệt và sợ lạnh. Chắc chắn là tuyến giáp?|No, a blood test can tell ~ Không, xét nghiệm máu mới biết|Yes, surely ~ Chắc chắn rồi|Only if you sneeze ~ Chỉ khi hắt hơi
r|Has your body lately felt too fast, too slow or just right?|Gần đây cơ thể bạn thấy quá nhanh, quá chậm hay vừa vặn?
u|NIDDK: hypothyroidism|https://www.niddk.nih.gov/health-information/endocrine-diseases/hypothyroidism

@med10|Periods are not a test of courage|Đau bụng kinh không phải bài thử lòng dũng cảm
s|Some cramps are common. Pain that makes you miss school or work is not something to simply bear.|Hơi đau bụng kinh là chuyện thường. Đau tới mức phải nghỉ học, nghỉ làm thì không phải điều cứ phải chịu.
s|In endometriosis, tissue like the lining of the womb grows outside it. About 1 in 10 women of reproductive age live with it, and it takes 4 to 12 years on average to get a name.|Trong lạc nội mạc tử cung, mô giống lớp lót tử cung mọc ra bên ngoài. Khoảng 1 trên 10 phụ nữ trong tuổi sinh sản sống với nó, và trung bình mất 4 đến 12 năm mới được gọi đúng tên.
s|PCOS can bring rare or missing periods, acne and extra hair, and it raises the risk of type 2 diabetes. Up to 7 in 10 people with it are not diagnosed. In May 2026 experts gave it a new name, PMOS, because it is about hormones and metabolism, not only ovaries.|PCOS có thể gây kinh thưa hoặc mất kinh, mụn và nhiều lông, đồng thời tăng nguy cơ tiểu đường loại 2. Có tới 7 trên 10 người mắc chưa được chẩn đoán. Tháng 5 năm 2026, các chuyên gia đặt tên mới là PMOS, vì đây là chuyện hormone và trao đổi chất, không chỉ của buồng trứng.
s|See a doctor if you soak a pad every hour, if periods stop for three months, or if pain rules your week. Sudden strong pain, fainting, or bleeding in pregnancy needs urgent care.|Đi khám nếu một giờ đã ướt đẫm một miếng băng, nếu mất kinh ba tháng, hoặc nếu cơn đau chi phối cả tuần. Đau dữ dội đột ngột, ngất, hoặc ra máu khi mang thai thì cần cấp cứu.
v|period|kỳ kinh nguyệt|Monthly bleeding from the womb|Máu ra hằng tháng từ tử cung
v|cramp|cơn co thắt|A tight, painful squeeze of a muscle|Cơn bóp chặt gây đau của cơ
v|ovary|buồng trứng|An organ that makes eggs and hormones|Cơ quan tạo trứng và hormone
q|Pain makes you miss work every month. What is a good plan?|Đau làm bạn nghỉ làm mỗi tháng. Nên làm gì?|Write it down and see a doctor ~ Ghi lại và đi khám|Hide it ~ Giấu đi|Wait ten years ~ Chờ mười năm
q|What is the new name of PCOS?|Tên mới của PCOS là gì?|PMOS ~ PMOS|IBS ~ IBS|CPR ~ CPR
r|What did people around you teach you about pain: to speak or to stay quiet?|Người quanh bạn dạy bạn điều gì về cơn đau: nói ra hay im lặng?
u|WHO: endometriosis|https://who.int/news-room/fact-sheets/detail/endometriosis
u|WHO: polycystic ovary syndrome|https://www.who.int/news-room/fact-sheets/detail/polycystic-ovary-syndrome
u|Endocrine Society 2026: the new name PMOS|https://www.endocrine.org/news-and-advocacy/news-room/2026/pcos-name-change

@med11|More than a headache|Không chỉ là đau đầu
s|Migraine is a brain condition, not a weak character. The pain often throbs, on one side, for 4 to 72 hours, with nausea or trouble with light and sound.|Migraine (đau nửa đầu) là một bệnh của não, không phải do yếu đuối. Cơn đau thường giật theo nhịp, ở một bên, kéo dài 4 đến 72 giờ, kèm buồn nôn hoặc sợ ánh sáng, tiếng động.
s|Some people first see zigzag lines or blind spots. This is called an aura, and it usually passes.|Có người thấy những đường ngoằn ngoèo hay mảng tối trước đó. Đó gọi là tiền triệu, và thường tự hết.
s|Poor sleep, skipped meals, stress, alcohol, hormones and stopping coffee can set it off. Here is a trap: pain pills on more than about 3 days a week can bring more headaches.|Ngủ kém, bỏ bữa, căng thẳng, rượu, hormone và ngưng cà phê có thể khởi động cơn đau. Có một cái bẫy: uống thuốc giảm đau hơn khoảng 3 ngày mỗi tuần có thể gây thêm đau đầu.
s|Call emergency services for the worst headache of your life, one that strikes suddenly, or one with weakness, trouble speaking, confusion, or fever and a stiff neck.|Gọi cấp cứu nếu đau đầu dữ dội nhất đời, đau ập tới đột ngột, hoặc kèm yếu người, khó nói, lú lẫn, hay sốt và cứng cổ.
v|migraine|migraine, đau nửa đầu|A brain condition with strong headaches|Bệnh của não gây những cơn đau đầu mạnh
v|nausea|buồn nôn|Feeling that you may vomit|Cảm giác sắp nôn
v|aura|tiền triệu|Warning signs before a migraine|Dấu hiệu báo trước cơn migraine
q|What can too many pain pills do?|Uống quá nhiều thuốc giảm đau có thể gây gì?|Cause more headaches ~ Gây thêm đau đầu|Cure migraine forever ~ Chữa khỏi mãi mãi|Improve hearing ~ Nghe rõ hơn
q|Which headache is an emergency?|Đau đầu nào là cấp cứu?|Sudden and the worst ever ~ Đột ngột và dữ dội nhất đời|Mild, after a long movie ~ Nhẹ, sau phim dài|One that fades with water ~ Uống nước là đỡ
r|What usually comes a few hours before your headaches?|Vài giờ trước khi đau đầu, thường có chuyện gì?
u|MedlinePlus: migraine|https://medlineplus.gov/ency/article/000709.htm

@med12|Your ears keep a budget|Đôi tai có một ngân sách|loud
s|Deep in the ear, tiny hair cells turn sound into signals. Loud sound tires them. If it is too loud for too long, some die, and they do not grow back.|Sâu trong tai, những tế bào lông tí hon biến âm thanh thành tín hiệu. Tiếng to làm chúng mệt. Nếu quá to và quá lâu, một số sẽ chết và không mọc lại.
s|Time and volume work together. The World Health Organization suggests up to 40 hours a week at 80 decibels, but only 4 hours at 90.|Thời gian và âm lượng đi cùng nhau. Tổ chức Y tế Thế giới gợi ý tối đa 40 giờ mỗi tuần ở mức 80 decibel, nhưng chỉ 4 giờ ở mức 90.
s|Ringing or dull hearing after a concert is a warning, even if it goes away by morning.|Ù tai hay nghe đục sau buổi hòa nhạc là lời cảnh báo, dù sáng hôm sau hết.
s|Keep the volume below 60%, use headphones that block noise so you need less, take quiet breaks, and wear earplugs at concerts. Sudden hearing loss in one ear needs a doctor the same day.|Giữ âm lượng dưới 60%, dùng tai nghe chống ồn để khỏi mở to, nghỉ yên tĩnh giữa chừng, và đeo nút tai khi đi hòa nhạc. Mất thính lực đột ngột ở một tai cần khám ngay trong ngày.
v|decibel|decibel|A unit for how loud a sound is|Đơn vị đo độ to của âm thanh
v|tinnitus|ù tai|Ringing with no outside sound|Tiếng ù khi bên ngoài không có âm thanh
v|earplug|nút tai|A soft piece that blocks sound|Miếng mềm chặn bớt âm thanh
q|Going from 80 to 90 decibels, the weekly time becomes...|Từ 80 lên 90 decibel, thời gian mỗi tuần còn...|Ten times shorter ~ Ngắn hơn mười lần|The same ~ Như cũ|Twice as long ~ Dài gấp đôi
q|Do lost hair cells grow back?|Tế bào lông đã mất có mọc lại không?|No ~ Không|Yes, every night ~ Có, mỗi đêm|Only in children ~ Chỉ ở trẻ em
r|Where is the loudest place in your week?|Nơi ồn nhất trong tuần của bạn là đâu?
u|WHO: safe listening|https://who.int/news-room/questions-and-answers/item/deafness-and-hearing-loss-safe-listening

@med13|Teeth count how often, not only how much|Răng đếm số lần, không chỉ số lượng
s|Bacteria on your teeth eat sugar and starch and make acid. Each snack starts a new acid attack.|Vi khuẩn trên răng ăn đường và tinh bột rồi tạo axit. Mỗi lần ăn vặt là một đợt axit mới.
s|Between attacks, saliva and fluoride repair the surface. One sweet with lunch is easier on teeth than sips of soda all afternoon.|Giữa các đợt, nước bọt và fluoride sửa lại bề mặt. Một món ngọt cùng bữa trưa dễ chịu cho răng hơn là nhấp nước ngọt cả buổi chiều.
s|An early white spot can still heal. A hole cannot, and it needs a dentist.|Đốm trắng sớm vẫn có thể hồi phục. Lỗ sâu thì không, và cần nha sĩ.
s|Gums that bleed when you brush are often inflamed. It is common, not normal. Gentle brushing twice a day and cleaning between teeth can turn early gum disease around.|Nướu chảy máu khi chải răng thường là đang viêm. Chuyện này phổ biến, không phải bình thường. Chải nhẹ hai lần mỗi ngày và làm sạch kẽ răng có thể đảo ngược bệnh nướu giai đoạn đầu.
v|saliva|nước bọt|The liquid in your mouth|Chất lỏng trong miệng
v|enamel|men răng|The hard outer layer of a tooth|Lớp cứng ngoài cùng của răng
v|gum|nướu, lợi|The soft pink tissue around teeth|Mô mềm màu hồng quanh răng
q|Which is harder on teeth?|Điều nào hại răng hơn?|Sipping soda for hours ~ Nhấp nước ngọt nhiều giờ|One dessert with a meal ~ Một món tráng miệng trong bữa|Drinking water ~ Uống nước lọc
q|Bleeding gums usually mean what?|Nướu chảy máu thường nghĩa là gì?|Inflamed gums ~ Nướu đang viêm|Very clean teeth ~ Răng rất sạch|Strong bones ~ Xương chắc
r|Which drink do you sip the longest?|Bạn nhấp món nước nào lâu nhất trong ngày?
u|NIDCR: how tooth decay works|https://nidcr.nih.gov/health-info/tooth-decay/more-info/tooth-decay-process
u|NIDCR: gum disease|https://www.nidcr.nih.gov/health-info/gum-disease

@med14|Read your skin like a map|Đọc làn da như bản đồ
s|Most moles are harmless. The ones to notice are the ones that change.|Đa số nốt ruồi là vô hại. Nốt cần để ý là nốt thay đổi.
s|Doctors use five letters. A: halves do not match. B: uneven border. C: several colors. D: wider than about 6 mm. E: it evolves. E is the one to remember.|Bác sĩ dùng năm chữ cái. A: hai nửa không giống nhau. B: bờ không đều. C: nhiều màu. D: rộng hơn khoảng 6 mm. E: đang thay đổi. E là chữ đáng nhớ nhất.
s|Melanoma is less common in darker skin, but often found late, in places with little sun: palms, soles, under the nails, in the mouth.|Ung thư hắc tố ít gặp hơn ở da sẫm màu, nhưng hay bị phát hiện trễ, ở nơi ít nắng: lòng bàn tay, lòng bàn chân, dưới móng, trong miệng.
s|Tanning beds add risk, most of all when you are young. Shade, clothes and broad-spectrum sunscreen of SPF 30 or more help.|Giường tắm nắng nhân tạo làm tăng nguy cơ, nhất là khi còn trẻ. Bóng râm, quần áo và kem chống nắng phổ rộng từ SPF 30 trở lên đều giúp.
v|mole|nốt ruồi|A small dark spot on the skin|Đốm sẫm nhỏ trên da
v|melanoma|ung thư hắc tố|A serious skin cancer of pigment cells|Ung thư da nghiêm trọng của tế bào sắc tố
v|sunscreen|kem chống nắng|A cream that blocks part of the sun's rays|Kem chặn bớt tia nắng
q|Which mole should be checked?|Nốt ruồi nào nên đi khám?|One that is changing ~ Nốt đang thay đổi|One you had since birth, unchanged ~ Nốt có từ nhỏ, không đổi|Any brown one ~ Mọi nốt màu nâu
q|Where does melanoma often hide in darker skin?|Ở da sẫm màu, ung thư hắc tố hay trốn ở đâu?|Palms, soles and nails ~ Lòng bàn tay, bàn chân và móng|Only the nose ~ Chỉ ở mũi|Only the hair ~ Chỉ ở tóc
r|Is there a spot on your skin you could photograph today and compare later?|Có đốm nào trên da bạn muốn chụp hôm nay để so sánh sau này?
u|American Academy of Dermatology: melanoma|https://www.aad.org/media/stats/conditions/melanoma-faqs

@med15|A sore back wants to move|Lưng đau muốn được cử động
s|Most sudden low back pain comes from muscles and small joints. Many people feel better within a week, and most within 4 to 6 weeks.|Đa số đau lưng dưới đột ngột đến từ cơ và khớp nhỏ. Nhiều người đỡ trong một tuần, và phần lớn trong 4 đến 6 tuần.
s|Long bed rest is old advice. Take it easy for a day or two, then walk and return to life step by step.|Nằm nghỉ dài ngày là lời khuyên cũ. Nhẹ nhàng một hai ngày, rồi đi bộ và trở lại sinh hoạt từng bước.
s|Is there one perfect posture? Probably not. Staying still for hours seems to be the bigger problem, so your next position is often your best one.|Có tư thế nào hoàn hảo không? Có lẽ không. Ngồi yên hàng giờ có vẻ mới là vấn đề lớn hơn, nên tư thế kế tiếp thường là tư thế tốt nhất.
s|Go to emergency care for numbness between the legs, new trouble holding urine or stool, or growing weakness in a leg. See a doctor for fever, weight loss, a hard fall, or pain that lasts over 4 weeks.|Đi cấp cứu nếu tê vùng giữa hai chân, bỗng khó giữ tiểu tiện hay đại tiện, hoặc chân yếu dần. Đi khám nếu sốt, sụt cân, té mạnh, hoặc đau hơn 4 tuần.
v|posture|tư thế|The way you hold your body|Cách bạn giữ cơ thể
v|numbness|tê, mất cảm giác|Loss of feeling in a part of the body|Mất cảm giác ở một phần cơ thể
v|spine|cột sống|The line of bones in the back|Hàng xương dọc lưng
q|What usually helps an ordinary sore back?|Điều gì thường giúp lưng đau thông thường?|Gentle movement ~ Cử động nhẹ nhàng|A month in bed ~ Nằm một tháng|Lifting heavier things ~ Nâng đồ nặng hơn
q|Which sign means emergency care?|Dấu hiệu nào cần cấp cứu?|Numbness between the legs ~ Tê vùng giữa hai chân|A stiff morning ~ Buổi sáng hơi cứng lưng|A yawn ~ Một cái ngáp
r|What could remind you to stand up every hour?|Điều gì có thể nhắc bạn đứng dậy mỗi giờ?
u|MedlinePlus: low back pain|https://medlineplus.gov/ency/article/007425.htm

@med16|Asthma and allergy: when guards overreact|Hen suyễn và dị ứng: khi lính gác quá tay
s|An allergy is the immune system treating pollen, peanuts or cat hair as an enemy. Most of the time it is itchy and annoying.|Dị ứng là khi hệ miễn dịch xem phấn hoa, đậu phộng hay lông mèo như kẻ thù. Phần lớn chỉ ngứa và khó chịu.
s|Asthma makes the airways swell and tighten. It does not always whistle. A dry cough at night or during exercise can be the only sign.|Hen suyễn làm đường thở sưng và co lại. Không phải lúc nào cũng khò khè. Ho khan ban đêm hay khi vận động có thể là dấu hiệu duy nhất.
s|A rescue inhaler opens the airways for now. A controller inhaler calms the swelling day after day. Needing the rescue one often means the plan should be reviewed.|Bình xịt cắt cơn mở đường thở ngay lúc đó. Bình xịt kiểm soát làm dịu chỗ sưng ngày qua ngày. Phải dùng bình cắt cơn thường xuyên nghĩa là nên xem lại kế hoạch điều trị.
s|Anaphylaxis is the dangerous one: hives, a swollen throat, trouble breathing, vomiting or fainting, often within minutes. Use epinephrine at once and call emergency services. Do not wait to see if an allergy pill works.|Sốc phản vệ mới nguy hiểm: nổi mề đay, sưng họng, khó thở, nôn hoặc ngất, thường trong vài phút. Dùng epinephrine ngay và gọi cấp cứu. Đừng chờ xem thuốc dị ứng có tác dụng không.
v|airway|đường thở|The path air takes to the lungs|Đường không khí đi vào phổi
v|inhaler|bình xịt hen|A small device to breathe in medicine|Dụng cụ nhỏ để hít thuốc
v|anaphylaxis|sốc phản vệ|A sudden, life-threatening allergic reaction|Phản ứng dị ứng đột ngột, đe dọa tính mạng
q|A friend has hives, a swollen throat and cannot breathe well. First step?|Bạn của bạn nổi mề đay, sưng họng, khó thở. Bước đầu tiên?|Epinephrine and call for help ~ Epinephrine và gọi cấp cứu|Wait an hour ~ Chờ một tiếng|Offer cake ~ Mời ăn bánh
q|Can a cough be the only sign of asthma?|Ho có thể là dấu hiệu duy nhất của hen không?|Yes ~ Có|No, never ~ Không bao giờ|Only in fish ~ Chỉ ở cá
r|Do you know where someone close to you keeps their emergency medicine?|Bạn có biết người thân để thuốc khẩn cấp ở đâu không?
u|American Academy of Allergy, Asthma and Immunology: anaphylaxis|https://www.aaaai.org/Conditions-Treatments/Allergies/Anaphylaxis
u|MSD Manual: asthma|https://www.msdmanuals.com/home/lung-and-airway-disorders/asthma/asthma

@med17|Infections that make no noise|Những nhiễm trùng không gây tiếng động
s|Some infections passed through sex or close contact have no symptoms at all. That is why a test tells you more than a feeling does.|Một số nhiễm trùng lây qua tình dục hoặc tiếp xúc gần không có triệu chứng nào. Vì vậy xét nghiệm cho bạn biết nhiều hơn cảm giác.
s|Chlamydia is often silent, yet it can lead to infertility in women. The right antibiotic cures it. US advice is a yearly test for sexually active women under 25.|Chlamydia thường im lặng, nhưng có thể dẫn tới vô sinh ở phụ nữ. Đúng kháng sinh là khỏi. Ở Mỹ, khuyến cáo là phụ nữ dưới 25 tuổi có quan hệ tình dục nên xét nghiệm mỗi năm.
s|Nearly everyone meets HPV at some point. About 9 in 10 infections clear by themselves within 2 years. The ones that stay can cause cancer years later, in women and in men.|Gần như ai cũng gặp HPV một lúc nào đó. Khoảng 9 trên 10 lần nhiễm tự hết trong 2 năm. Lần nào ở lại có thể gây ung thư nhiều năm sau, ở cả nữ và nam.
s|The HPV vaccine works best before contact, usually at age 11 to 12, and many older teens and young adults can still get it. Having one of these infections is a health matter, not a verdict on a person.|Vắc xin HPV hiệu quả nhất trước khi tiếp xúc, thường ở tuổi 11 đến 12, và nhiều bạn lớn hơn vẫn có thể tiêm. Mắc những nhiễm trùng này là chuyện sức khỏe, không phải lời phán xét về một người.
v|screening|tầm soát|Testing people who feel well|Xét nghiệm người đang thấy khỏe
v|contagious|dễ lây|Able to pass from person to person|Có thể lây từ người này sang người khác
v|infertility|vô sinh, hiếm muộn|Difficulty having a baby|Khó có con
q|You feel fine. Can you still have chlamydia?|Bạn thấy khỏe. Vẫn có thể bị chlamydia không?|Yes, a test can tell ~ Có, xét nghiệm mới biết|No ~ Không|Only with a fever ~ Chỉ khi sốt
q|What happens to most HPV infections?|Đa số lần nhiễm HPV thì sao?|They clear within two years ~ Tự hết trong hai năm|They all become cancer ~ Đều thành ung thư|They turn into flu ~ Thành cúm
r|What would make asking for a test feel easier?|Điều gì khiến việc đi xét nghiệm dễ mở lời hơn?
u|CDC: about chlamydia|https://cdc.gov/chlamydia/about/
u|CDC: about HPV|https://www.cdc.gov/hpv/about

@med18|Medicine, labels and a good doctor visit|Thuốc, nhãn thuốc và một lần khám tốt
s|Acetaminophen, also called paracetamol, is safe at the right dose and dangerous above it. It hides in over 600 products, such as cold and flu mixes. The US limit for healthy adults is 4,000 mg a day from everything together, and some people need less.|Acetaminophen, còn gọi là paracetamol, an toàn khi đúng liều và nguy hiểm khi quá liều. Nó có trong hơn 600 sản phẩm, như thuốc cảm cúm. Mức tối đa ở Mỹ cho người lớn khỏe mạnh là 4.000 mg mỗi ngày tính tất cả cộng lại, và có người cần ít hơn.
s|Too much can hurt the liver before you feel anything. If you think someone took too much, call poison control or emergency services now, even if they feel fine.|Quá liều có thể hại gan trước khi bạn thấy gì. Nếu nghi ai đó uống quá liều, hãy gọi trung tâm chống độc hoặc cấp cứu ngay, dù họ thấy khỏe.
s|Antibiotics fight some bacteria. They do nothing for colds or flu, which are viruses. Never share them or save them for later.|Kháng sinh chống một số vi khuẩn. Chúng vô dụng với cảm hay cúm, vốn do virus. Đừng chia cho người khác hay để dành.
s|For a visit, bring one page: what you feel, when it started, what makes it better or worse, and every pill and supplement. Then ask: what could this be, what else could it be, and when should I come back?|Khi đi khám, mang theo một trang: bạn thấy gì, từ khi nào, điều gì làm đỡ hay nặng hơn, và mọi loại thuốc, thực phẩm bổ sung. Rồi hỏi: đây có thể là gì, còn có thể là gì khác, và khi nào tôi nên quay lại?
v|dose|liều|How much medicine is taken at one time|Lượng thuốc dùng một lần
v|side effect|tác dụng phụ|An unwanted effect of a medicine|Tác động không mong muốn của thuốc
v|supplement|thực phẩm bổ sung|Vitamins or extras added to food|Vitamin hay chất thêm ngoài bữa ăn
q|You took a cold mix. What do you check before a painkiller?|Bạn đã uống thuốc cảm. Trước khi uống giảm đau, cần xem gì?|If both contain acetaminophen ~ Cả hai có acetaminophen không|The color of the box ~ Màu hộp|The price ~ Giá tiền
q|Do antibiotics help a cold?|Kháng sinh có giúp hết cảm không?|No, a cold is a virus ~ Không, cảm là do virus|Yes, faster ~ Có, nhanh hơn|Only the pink ones ~ Chỉ loại màu hồng
r|If you had ten minutes with a doctor tomorrow, what would you ask first?|Nếu ngày mai có mười phút với bác sĩ, bạn sẽ hỏi gì trước?
u|FDA: do not overuse acetaminophen|https://www.fda.gov/consumers/consumer-updates/dont-overuse-acetaminophen
u|CDC: antibiotic do's and don'ts|https://www.cdc.gov/antibiotic-use/about/index.html
u|MedlinePlus: make the most of your doctor visit|https://medlineplus.gov/ency/patientinstructions/000860.htm
`);
