// Thinking Gym. Tools: %id|en|vi|core en|core vi, then + steps (3), x trap.
// Cases: @id|set|level|tool|en|vi, s situation, then b (two baskets) with i|1 or 2|..., or o (put in order) with i||... in the right order,
// a|2 thought through, 1 fair, 0 reflex|en|vi|why en|why vi, t takeaway.
window.GYM_TOOLS = String.raw`
%stop|The stopping point|Điểm dừng|Your first answer comes from habit. Your second one comes from you.|Câu trả lời đầu tiên đến từ thói quen. Câu thứ hai mới thật sự là của bạn.
+|Notice the urge to answer at once.|Nhận ra mình đang muốn trả lời ngay.
+|Breathe out slowly and name what you feel.|Thở ra thật chậm và gọi tên cảm xúc.
+|Ask: does this need an answer now?|Tự hỏi: việc này có cần trả lời ngay không?
x|A pause is not silence as punishment. Say when you will come back.|Dừng lại không phải là im lặng để phạt nhau. Hãy nói khi nào bạn sẽ trả lời.

%fact|Fact or guess|Sự thật hay suy đoán|A fact is what a camera would record. The rest is the story we add.|Sự thật là thứ máy quay ghi lại được. Phần còn lại là câu chuyện ta thêm vào.
+|Write what you saw or heard, word for word.|Viết lại đúng điều bạn thấy hoặc nghe.
+|Mark every sentence that explains why.|Đánh dấu mọi câu giải thích vì sao.
+|Find one other story that fits the same facts.|Tìm một câu chuyện khác cũng khớp với sự thật đó.
x|A guess is not wrong. It is only unfinished until you check it.|Suy đoán không sai. Nó chỉ chưa xong cho đến khi bạn kiểm tra.

%root|Dig for the root|Đào tới gốc|Fixing what you can see is quick. Fixing the cause lasts.|Sửa cái thấy được thì nhanh. Sửa nguyên nhân thì bền.
+|State the problem without blaming anyone.|Nêu vấn đề mà không đổ lỗi cho ai.
+|Ask why, then ask why again of the answer.|Hỏi vì sao, rồi hỏi vì sao với chính câu trả lời đó.
+|Stop at a cause you can change.|Dừng ở nguyên nhân mà bạn thay đổi được.
x|If the last why ends in a person's character, you stopped too early.|Nếu chữ vì sao cuối cùng rơi vào tính cách một người, bạn đã dừng quá sớm.

%split|Clean boxes|Chia nhóm gọn|Split a big question into parts that do not overlap and leave nothing out.|Chia câu hỏi lớn thành những phần không chồng nhau và không bỏ sót.
+|Pick one way to divide: time, people, money or steps.|Chọn một cách chia: thời gian, con người, tiền hoặc các bước.
+|Check that no item fits in two boxes.|Kiểm tra không có món nào nằm ở hai nhóm.
+|Ask what would be left on the floor.|Hỏi xem còn gì bị bỏ ra ngoài.
x|A box called Other that is full means your split is not working.|Nếu nhóm Khác đầy ắp thì cách chia của bạn chưa ổn.

%top|Answer first|Kết luận trước|Say the main point, then the reasons, then the details.|Nói ý chính, rồi lý do, rồi mới đến chi tiết.
+|Finish this sentence: I suggest that...|Hoàn thành câu: Tôi đề nghị...
+|Give two or three reasons, strongest first.|Đưa hai hoặc ba lý do, mạnh nhất trước.
+|Keep the details ready for questions.|Để dành chi tiết cho lúc được hỏi.
x|With sad or personal news, start with care, not with the conclusion.|Với tin buồn hay chuyện riêng, hãy bắt đầu bằng sự quan tâm, đừng bắt đầu bằng kết luận.

%proof|How do we know?|Làm sao ta biết?|A claim is only as strong as what holds it up.|Một khẳng định chỉ vững bằng thứ nâng đỡ nó.
+|Find who first said it and how they know.|Tìm người nói đầu tiên và vì sao họ biết.
+|Ask: compared with what?|Hỏi: so với cái gì?
+|Look for a second source that does not copy the first.|Tìm nguồn thứ hai không chép lại nguồn đầu.
x|Many people repeating one source is still one source.|Nhiều người lặp lại một nguồn thì vẫn chỉ là một nguồn.

%bias|Mind's shortcuts|Lối tắt của não|The brain likes answers that are easy, recent and flattering.|Bộ não thích câu trả lời dễ, mới gặp và hợp ý mình.
+|Ask what you hope is true.|Hỏi mình đang mong điều gì là thật.
+|Look for one thing that would prove you wrong.|Tìm một điều có thể chứng minh bạn sai.
+|Imagine a friend in your place. What would you tell them?|Hình dung một người bạn ở vị trí của bạn. Bạn sẽ khuyên gì?
x|Seeing bias only in other people is also a bias.|Chỉ thấy thiên kiến ở người khác cũng là một thiên kiến.

%other|Their window|Nhìn từ cửa sổ của họ|Before you answer someone, say their view so well that they nod.|Trước khi đáp lại ai, hãy nói được quan điểm của họ đến mức họ gật đầu.
+|What do they want? What are they afraid of?|Họ muốn gì? Họ sợ gì?
+|What do they know that you do not?|Họ biết điều gì mà bạn không biết?
+|Repeat it back and ask: did I get that right?|Nhắc lại và hỏi: mình hiểu vậy đúng không?
x|Understanding someone does not mean agreeing with them.|Hiểu một người không có nghĩa là đồng ý với họ.

%trade|What it costs|Cái giá của lựa chọn|Every yes is a quiet no to something else.|Mỗi lần gật đầu là một lần âm thầm từ chối điều khác.
+|Name what you give up with each option.|Gọi tên thứ bạn mất ở mỗi lựa chọn.
+|Ask: and then what happens?|Hỏi: rồi sau đó chuyện gì xảy ra?
+|Check which choice is easy to undo.|Xem lựa chọn nào dễ làm lại.
x|Doing nothing is also a choice, and it has a cost too.|Không làm gì cũng là một lựa chọn, và nó cũng có giá.

%odds|Think in chances|Nghĩ theo khả năng|Few things are certain. Say how sure you are, then move when you learn more.|Ít điều gì chắc chắn. Hãy nói bạn chắc đến đâu, rồi điều chỉnh khi biết thêm.
+|Give your belief a number from 0 to 100.|Cho niềm tin của bạn một con số từ 0 đến 100.
+|Ask how often this usually happens.|Hỏi chuyện này thường xảy ra bao nhiêu lần.
+|Move the number when new facts come in.|Đổi con số khi có thông tin mới.
x|A good decision can end badly, and a bad one can get lucky.|Quyết định tốt vẫn có thể gặp kết quả xấu, còn quyết định dở vẫn có lúc gặp may.

%flow|See the whole chain|Thấy cả chuỗi|A small change at one end can become a wave at the other.|Một thay đổi nhỏ ở đầu này có thể thành con sóng ở đầu kia.
+|Draw the steps from supplier to customer.|Vẽ các bước từ nhà cung cấp đến khách hàng.
+|Find the slowest step. It sets the speed.|Tìm bước chậm nhất. Nó quyết định tốc độ.
+|Share real demand, not only orders.|Chia sẻ nhu cầu thật, đừng chỉ chia sẻ đơn đặt hàng.
x|Making one step faster is no help if goods then wait at the next one.|Làm một bước nhanh hơn cũng vô ích nếu hàng lại nằm chờ ở bước sau.

%total|Total cost|Tổng chi phí|The price on the paper is only the first part of what you pay.|Giá trên giấy chỉ là phần đầu của số tiền bạn trả.
+|Add shipping, duty, storage, defects and delay.|Cộng vận chuyển, thuế, lưu kho, hàng lỗi và chậm trễ.
+|Compare the cost for each good unit that arrives.|So sánh chi phí cho mỗi món hàng tốt nhận được.
+|Ask what a missed delivery would cost.|Hỏi nếu giao trễ thì mất bao nhiêu.
x|The cheapest quote can be the most expensive choice.|Báo giá rẻ nhất có thể là lựa chọn đắt nhất.
`;
window.GYM_SETS = [
  ['home', '#fbc3d0', 1, 'Under one roof', 'Chung một mái nhà'], ['friends', '#ffdba8', 1, 'Between friends', 'Giữa bạn bè'], ['work', '#c4daf2', 2, 'At work', 'Ở chỗ làm'], ['money', '#bfe5dc', 2, 'Money sense', 'Chuyện tiền bạc'],
  ['news', '#cfd3f7', 3, 'News and feeds', 'Tin tức và mạng xã hội'], ['self', '#e3d3ee', 3, 'Big choices', 'Lựa chọn lớn'], ['stock', '#ffe3a1', 2, 'Supply Chain: the warehouse', 'Supply Chain: trong kho'], ['supply', '#ffcfc4', 3, 'Supply Chain: suppliers and delivery', 'Supply Chain: nhà cung cấp và giao hàng']
];
window.GYM_CASES = String.raw`
@h1|home|1|stop|The cold message|Tin nhắn lạnh lùng
s|You text your sister a long message about a hard day. Two hours later she answers: "ok".|Bạn nhắn cho chị một tin dài về một ngày mệt mỏi. Hai tiếng sau chị trả lời: "ok".
b|Fact|Sự thật|Guess|Suy đoán
i|1|She answered after two hours|Chị trả lời sau hai tiếng
i|2|She is annoyed with me|Chị đang bực mình
i|2|She did not read it all|Chị không đọc hết
i|1|The answer was one word|Câu trả lời có một chữ
a|0|"Never mind. Forget it."|"Thôi khỏi. Quên đi."|This answers a story in your head, not her message.|Câu này đáp lại câu chuyện trong đầu bạn, không phải tin nhắn của chị.
a|2|Wait a little, then: "Are you busy? I would love to talk tonight."|Chờ một chút, rồi nhắn: "Chị đang bận à? Tối nay em muốn nói chuyện."|You checked the guess and said what you need.|Bạn vừa kiểm tra suy đoán, vừa nói ra điều mình cần.
a|1|Say nothing and see if she writes again|Im lặng và chờ xem chị có nhắn lại không|Calm, but she cannot know what you need.|Bình tĩnh đấy, nhưng chị không thể biết bạn cần gì.
t|One word is little information. Ask before you decide what it means.|Một chữ chứa rất ít thông tin. Hãy hỏi trước khi quyết định nó có nghĩa gì.

@h2|home|1|root|The sink is full again|Bồn rửa lại đầy
s|For the third time this week the dishes are left overnight. Everyone at home says they are tired.|Lần thứ ba trong tuần, chén bát để qua đêm. Ai trong nhà cũng nói mình mệt.
b|What we see|Biểu hiện|Possible cause|Nguyên nhân có thể
i|1|The sink is full at night|Bồn rửa đầy vào buổi tối
i|2|Nobody agreed whose turn it is|Chưa ai thống nhất đến lượt ai
i|1|There are no clean bowls in the morning|Buổi sáng không còn tô sạch
i|2|Dinner now ends very late|Giờ ăn tối kết thúc rất trễ
a|0|Tell everyone they are lazy|Nói mọi người lười biếng|It names a character, so nothing about the evening changes.|Câu này nói về tính cách, nên buổi tối vẫn y như cũ.
a|1|Wash them all yourself tonight|Tối nay tự rửa hết|The sink is clean, but the cause comes back tomorrow.|Bồn sạch, nhưng nguyên nhân sẽ quay lại ngày mai.
a|2|Agree on turns, and wash up right after dinner for one week|Chia lượt và rửa ngay sau bữa tối, thử một tuần|It changes the cause, and a week shows if it works.|Cách này đổi được nguyên nhân, và một tuần đủ để xem có hiệu quả không.
t|When a problem repeats, change the system, not the scolding.|Khi vấn đề lặp lại, hãy đổi cách làm, đừng chỉ đổi lời trách.

@h3|home|1|other|Grandma and the salt|Bà và lọ muối
s|The doctor asked your grandmother to eat less salt. She says: "Food without salt is not food."|Bác sĩ dặn bà ăn bớt mặn. Bà nói: "Đồ ăn không mặn thì đâu phải đồ ăn."
b|What she may want|Điều bà có thể muốn|What you want|Điều bạn muốn
i|1|To enjoy her meals|Được ăn ngon miệng
i|1|To decide for herself|Được tự quyết định
i|2|To see her blood pressure go down|Thấy huyết áp của bà giảm
i|2|To stop worrying about her|Không phải lo cho bà nữa
a|2|Ask which dishes matter most to her, and try lime and herbs in the others|Hỏi món nào bà quý nhất, rồi thử chanh và rau thơm ở các món khác|She keeps her joy and her say, and the salt still goes down.|Bà vẫn có niềm vui và quyền quyết định, mà lượng muối vẫn giảm.
a|0|Hide the salt|Giấu lọ muối|It solves your worry, not hers, and costs trust.|Cách này gỡ nỗi lo của bạn chứ không phải của bà, và làm mất lòng tin.
a|1|Explain the risks to her again|Giải thích lại các rủi ro cho bà|Useful once. But she already knows, and her reason was taste.|Nói một lần thì có ích. Nhưng bà biết rồi, lý do của bà là khẩu vị.
t|People change more easily when the thing they love is still on the table.|Người ta dễ thay đổi hơn khi điều họ yêu thích vẫn còn trên bàn.

@h4|home|1|split|Moving day|Ngày dọn nhà
s|You move house in ten days. The list in your head is a storm: boxes, internet, friends, cleaning, keys.|Mười ngày nữa bạn dọn nhà. Danh sách trong đầu rối như bão: thùng, internet, bạn bè, dọn dẹp, chìa khóa.
o|Put the steps in a sensible order|Xếp các bước theo thứ tự hợp lý
i||Write every task on one page|Ghi mọi việc ra một trang
i||Group them: before, moving day, after|Chia nhóm: trước, trong ngày dọn, sau đó
i||Mark the ones that need other people|Đánh dấu việc cần người khác
i||Call those people first|Gọi cho những người đó trước
a|1|Start packing the nearest room|Bắt đầu đóng đồ ở phòng gần nhất|It feels good, but the internet visit may need a week's notice.|Làm vậy thấy thích, nhưng thợ internet có thể cần hẹn trước cả tuần.
a|2|Split by time, then book everything that needs waiting|Chia theo thời gian, rồi đặt lịch mọi việc phải chờ|Waiting tasks start earliest, because you cannot hurry them later.|Việc phải chờ cần bắt đầu sớm nhất, vì sau này không thể hối được.
a|0|Do whatever feels most urgent each morning|Mỗi sáng làm việc nào thấy gấp nhất|Urgent is loud, so the quiet tasks get lost.|Việc gấp thì ồn ào, nên những việc im lặng dễ bị quên.
t|Group first, then start with what has to wait for others.|Chia nhóm trước, rồi bắt đầu từ việc phải chờ người khác.

@h5|home|1|bias|The broken cup|Chiếc ly vỡ
s|Your favourite cup is broken. Your little cousin was in the kitchen this morning, and he broke a plate last month.|Chiếc ly bạn thích bị vỡ. Sáng nay em họ nhỏ có vào bếp, và tháng trước em từng làm vỡ một cái đĩa.
b|Points to this cup|Liên quan tới chiếc ly này|Only about the past|Chỉ là chuyện cũ
i|1|He was in the kitchen this morning|Sáng nay em có vào bếp
i|2|He broke a plate last month|Tháng trước em làm vỡ đĩa
i|1|The window was open and the cup stood on the sill|Cửa sổ mở và ly đặt trên bệ cửa
i|2|He is always running around|Em lúc nào cũng chạy nhảy
a|0|"You broke it again, didn't you?"|"Lại là em làm vỡ đúng không?"|The question already holds the answer, so you will learn nothing new.|Câu hỏi đã chứa sẵn câu trả lời, nên bạn sẽ không biết thêm gì.
a|1|Say nothing, it is only a cup|Bỏ qua, chỉ là chiếc ly|Kind, though you may keep suspecting him.|Hiền đấy, nhưng có thể bạn vẫn nghi em.
a|2|"My cup is broken. Did you see what happened?"|"Ly của anh chị vỡ rồi. Em có thấy chuyện gì xảy ra không?"|An open question leaves room for the wind, the cat or the truth.|Câu hỏi mở chừa chỗ cho gió, cho con mèo, hoặc cho sự thật.
t|The past can start a guess. It cannot finish the investigation.|Chuyện cũ có thể gợi ra suy đoán, nhưng không thể kết thúc cuộc điều tra.

@f1|friends|1|fact|Left out of the photo|Không có mình trong ảnh
s|You see a photo of four friends at a cafe. Nobody told you about it.|Bạn thấy ảnh bốn người bạn ngồi ở quán cà phê. Không ai nói với bạn.
b|Fact|Sự thật|Guess|Suy đoán
i|1|There are four people in the photo|Trong ảnh có bốn người
i|2|They planned it without me|Họ lên kế hoạch mà bỏ mình ra
i|1|I heard about it from the photo|Mình biết chuyện qua tấm ảnh
i|2|They do not like me any more|Họ không còn quý mình nữa
a|2|"That cafe looks lovely. I would like to come next time."|"Quán đó dễ thương quá. Lần sau cho mình đi với nha."|It is honest about your wish and accuses nobody.|Câu này thành thật về điều bạn muốn mà không buộc tội ai.
a|0|Leave the group chat|Rời nhóm chat|A big answer to a small amount of information.|Một phản ứng lớn cho một chút thông tin nhỏ.
a|1|Ask one friend how the day came about|Hỏi một bạn xem buổi đó diễn ra thế nào|You check the story. Adding what you wish for would help even more.|Bạn đã kiểm tra câu chuyện. Nói thêm điều mình mong thì còn tốt hơn.
t|A photo shows who was there. It does not show why.|Tấm ảnh cho thấy ai có mặt. Nó không cho thấy vì sao.

@f2|friends|1|trade|Yes to everything|Việc gì cũng gật
s|A friend asks you to help with a move on Saturday. You promised yourself that day for rest, after a heavy week.|Một người bạn nhờ bạn phụ dọn nhà thứ Bảy. Bạn đã tự hứa nghỉ ngơi ngày đó sau một tuần nặng nề.
b|Cost of yes|Cái giá khi gật đầu|Cost of no|Cái giá khi từ chối
i|1|You start Monday still tired|Thứ Hai bắt đầu mà vẫn mệt
i|2|Your friend needs to find someone else|Bạn ấy phải tìm người khác
i|1|You may help with a heavy heart|Có thể bạn giúp mà lòng nặng trĩu
i|2|You miss a chance to be there for them|Bạn lỡ một dịp ở bên bạn mình
a|0|Say yes, then complain about it later|Gật đầu rồi than thở sau|You pay the price, and so does the friendship.|Bạn trả giá, và tình bạn cũng trả giá.
a|2|"I need to rest on Saturday, but I can come for two hours in the morning."|"Thứ Bảy mình cần nghỉ, nhưng sáng mình qua phụ hai tiếng được."|A clear limit with a real offer inside it.|Một giới hạn rõ ràng, bên trong có sự giúp đỡ thật.
a|1|Say you are busy that day|Nói là hôm đó bận|It protects your rest, but a plain reason is easier to trust.|Cách này giữ được ngày nghỉ, nhưng lý do thật dễ tin hơn.
t|A small honest yes is worth more than a big unwilling one.|Một cái gật đầu nhỏ mà thật lòng quý hơn một cái gật đầu lớn mà miễn cưỡng.

@f3|friends|1|other|Two friends, one fight|Hai người bạn, một trận cãi
s|Two of your friends argue about money for a trip. Each one asks you: "I'm right, aren't I?"|Hai người bạn của bạn cãi nhau về tiền đi chơi. Ai cũng hỏi bạn: "Mình đúng mà, phải không?"
b|Helps them talk|Giúp họ nói chuyện|Makes a judge of you|Biến bạn thành quan tòa
i|1|Asking each what felt unfair|Hỏi từng người điều gì thấy không công bằng
i|2|Saying who is right|Nói ai đúng
i|1|Checking what was agreed before the trip|Xem lại đã thống nhất gì trước chuyến đi
i|2|Carrying messages from one to the other|Chuyển lời từ người này sang người kia
a|1|Stay out of it completely|Đứng ngoài hoàn toàn|Safe for you, though a small question could help them.|An toàn cho bạn, nhưng một câu hỏi nhỏ có thể giúp được họ.
a|0|Agree with whoever is speaking to you|Ai nói chuyện thì đồng ý với người đó|Both will compare notes one day.|Rồi một ngày hai người sẽ kể lại cho nhau nghe.
a|2|"I hear why you are upset. What do you think it looked like to her?"|"Mình hiểu vì sao bạn buồn. Bạn nghĩ nhìn từ phía cô ấy thì sao?"|You care for one friend and open a window to the other.|Bạn quan tâm người này, đồng thời mở cửa sổ nhìn sang người kia.
t|You can hold someone's feelings without signing their verdict.|Bạn có thể đón nhận cảm xúc của một người mà không cần ký vào phán quyết của họ.

@f4|friends|1|proof|Everyone says so|Ai cũng nói vậy
s|A friend says: "Don't trust Lan. Everyone knows she talks behind people's backs."|Một người bạn nói: "Đừng tin Lan. Ai cũng biết nó hay nói xấu sau lưng."
o|Order the questions from first to last|Xếp các câu hỏi theo thứ tự nên hỏi
i||What exactly happened?|Chuyện cụ thể là gì?
i||Did you see it yourself, or hear it?|Bạn tự thấy hay nghe kể lại?
i||Who told it first?|Ai là người kể đầu tiên?
i||What would Lan say about it?|Lan sẽ nói gì về chuyện này?
a|2|Keep your own view open, and do not pass it on|Giữ cho mình cái nhìn mở, và không kể tiếp|The rumour stops with you until there is something to know.|Tin đồn dừng lại ở bạn cho đến khi có điều gì thật để biết.
a|0|Tell another friend to be careful with Lan|Dặn một bạn khác cẩn thận với Lan|Now one more person says so, with no new facts.|Giờ có thêm một người nói vậy, mà chẳng có sự thật nào mới.
a|1|Defend Lan at once|Bênh Lan ngay lập tức|Loyal, but you do not know what happened either.|Trọn tình, nhưng bạn cũng chưa biết chuyện gì đã xảy ra.
t|"Everyone" is usually two people. Ask for the first one.|"Ai cũng nói" thường chỉ là hai người. Hãy hỏi người đầu tiên.

@f5|friends|1|top|The late friend|Người bạn hay trễ
s|A close friend is late every time, often by forty minutes. Today you waited in the rain.|Một người bạn thân lần nào cũng trễ, thường tới bốn mươi phút. Hôm nay bạn đứng chờ dưới mưa.
o|Build a clear message|Dựng một lời nói rõ ràng
i||The point: I would like us to meet on time|Ý chính: mình muốn hai đứa gặp nhau đúng giờ
i||The fact: today I waited forty minutes|Sự việc: hôm nay mình chờ bốn mươi phút
i||The effect: I felt unimportant|Ảnh hưởng: mình thấy mình không quan trọng
i||The request: text me before you leave home|Đề nghị: nhắn mình trước khi ra khỏi nhà
a|0|"You are always so selfish."|"Lúc nào cậu cũng ích kỷ."|"Always" and "selfish" start a defence, not a change.|Chữ "lúc nào cũng" và "ích kỷ" khiến người ta phòng thủ, không phải thay đổi.
a|1|Come forty minutes late yourself next time|Lần sau mình cũng tới trễ bốn mươi phút|You save time, but your friend never learns why.|Bạn đỡ mất thời gian, nhưng bạn ấy không bao giờ biết vì sao.
a|2|Say the point, one fact, how it felt and one request|Nói ý chính, một sự việc, cảm giác và một đề nghị|It is short, specific and possible to do.|Ngắn gọn, cụ thể và làm được.
t|One fact, one feeling, one request. That is enough.|Một sự việc, một cảm xúc, một đề nghị. Vậy là đủ.

@w1|work|2|top|One minute with the boss|Một phút với sếp
s|In the lift your manager asks: "How is the project going?" You have one minute. The project is a week late because a partner sent files late.|Trong thang máy, sếp hỏi: "Dự án tới đâu rồi?" Bạn có một phút. Dự án trễ một tuần vì đối tác gửi tài liệu muộn.
o|Order your answer|Sắp xếp câu trả lời
i||We will finish on the 20th, one week late|Mình sẽ xong ngày 20, trễ một tuần
i||The reason: the partner's files came late|Lý do: tài liệu của đối tác tới muộn
i||What we did: two people now work on it|Đã làm: hiện có hai người cùng xử lý
i||What I need: your approval for one extra day of testing|Cần sếp: duyệt thêm một ngày kiểm thử
a|0|"Fine, everything is fine."|"Dạ ổn, mọi thứ đều ổn."|Comfortable today, and a surprise next week.|Hôm nay thì êm, tuần sau thì bất ngờ.
a|2|Give the date first, then the reason, then what you need|Nói ngày xong trước, rồi lý do, rồi điều cần giúp|Your manager can act even if the lift doors open.|Sếp có thể xử lý ngay cả khi cửa thang máy mở ra.
a|1|Tell the whole story from the beginning|Kể toàn bộ câu chuyện từ đầu|True and complete, but the main point may not arrive in time.|Đúng và đủ, nhưng ý chính có thể không kịp nói ra.
t|If you only get one sentence, make it the conclusion.|Nếu chỉ được nói một câu, hãy nói kết luận.

@w2|work|2|stop|The sharp email|Email gay gắt
s|A colleague writes, with the whole team in copy: "This report is full of mistakes. Did anyone check it?" You wrote the report.|Một đồng nghiệp gửi email, có cả nhóm cùng nhận: "Báo cáo này đầy lỗi. Có ai kiểm tra chưa?" Báo cáo đó do bạn viết.
b|In my control|Trong tầm tay mình|Not in my control|Ngoài tầm tay mình
i|2|The tone of the email|Giọng điệu của email
i|1|Checking which mistakes are real|Kiểm tra lỗi nào có thật
i|2|What the team thinks today|Hôm nay cả nhóm nghĩ gì
i|1|How and when I answer|Mình trả lời thế nào và lúc nào
a|1|Reply to all with a list of that person's old mistakes|Trả lời tất cả kèm danh sách lỗi cũ của người đó|It may feel fair, but the report still has its mistakes.|Có thể thấy công bằng, nhưng báo cáo vẫn còn lỗi.
a|2|"Thank you. Which parts did you see? I will send a corrected version by 3 pm."|"Cảm ơn bạn. Bạn thấy lỗi ở phần nào? Mình sẽ gửi bản sửa trước 3 giờ chiều."|You answer the content and leave the tone behind.|Bạn đáp lại nội dung và bỏ giọng điệu lại phía sau.
a|0|Answer within one minute, while your heart is racing|Trả lời trong một phút, khi tim còn đập nhanh|A fast email keeps the feeling and loses the thought.|Email viết vội giữ lại cảm xúc và đánh rơi suy nghĩ.
t|Answer the useful part. The tone belongs to the sender.|Hãy đáp lại phần có ích. Giọng điệu là của người gửi.

@w3|work|2|root|Customers are calling|Khách gọi liên tục
s|Calls to support doubled this month. Your manager wants to hire two more people.|Tháng này số cuộc gọi hỗ trợ tăng gấp đôi. Sếp muốn tuyển thêm hai người.
o|Dig down to the root|Đào dần tới gốc
i||Calls doubled|Cuộc gọi tăng gấp đôi
i||Most callers ask where their order is|Đa số hỏi đơn hàng đang ở đâu
i||The tracking message is no longer sent|Tin nhắn theo dõi đơn không còn được gửi
i||A system update switched that message off|Một bản cập nhật hệ thống đã tắt tin nhắn đó
a|2|Ask what the callers ask about before hiring|Xem khách hỏi về điều gì trước khi tuyển người|One repaired message may remove most of the calls.|Sửa một tin nhắn có thể làm giảm phần lớn cuộc gọi.
a|1|Hire one person now and look later|Tuyển một người ngay rồi xem sau|It eases the pain, but you may pay for the wrong cure.|Đỡ được trước mắt, nhưng có thể trả tiền cho sai cách chữa.
a|0|Ask the team to answer faster|Yêu cầu nhóm trả lời nhanh hơn|People run faster while the tap is still open.|Mọi người chạy nhanh hơn trong khi vòi nước vẫn mở.
t|Before adding hands, ask why there is more to carry.|Trước khi thêm người, hãy hỏi vì sao việc lại nhiều lên.

@w4|work|2|bias|The favourite idea|Ý tưởng cưng
s|You worked three months on a feature. In a test, eight of ten users did not notice it.|Bạn làm một tính năng suốt ba tháng. Khi thử nghiệm, tám trên mười người dùng không để ý tới nó.
b|Looks forward|Nhìn về phía trước|Looks back|Nhìn về phía sau
i|2|I already spent three months|Mình đã bỏ ra ba tháng
i|1|What would make people need this?|Điều gì khiến người ta cần nó?
i|2|It would be a shame to stop|Dừng lại thì tiếc quá
i|1|What else could I build next month?|Tháng tới mình có thể làm gì khác?
a|0|The test users were the wrong people|Người thử nghiệm không đúng đối tượng|Possible, but would you say that if eight had loved it?|Có thể. Nhưng nếu tám người thích nó, bạn có nói vậy không?
a|2|Decide now which result of a second small test would make you stop|Định trước kết quả nào của lần thử nhỏ thứ hai sẽ khiến bạn dừng|You set the rule before you see the answer.|Bạn đặt luật trước khi thấy đáp án.
a|1|Drop it at once|Bỏ ngay lập tức|Brave, though one test of ten people is a small sample.|Dũng cảm, nhưng một lần thử mười người vẫn là mẫu nhỏ.
t|Time already spent is gone. Choose with the time you still have.|Thời gian đã bỏ ra thì không lấy lại được. Hãy chọn bằng thời gian bạn còn.

@w5|work|2|split|Too much for Monday|Thứ Hai quá tải
s|Monday, 9 am. Six tasks, three people waiting, and one meeting without a clear purpose.|Chín giờ sáng thứ Hai. Sáu việc, ba người đang chờ, và một cuộc họp không rõ mục đích.
b|Important|Quan trọng|Only loud|Chỉ ồn ào
i|1|A contract that ends tomorrow|Hợp đồng hết hạn ngày mai
i|2|A chat message marked "urgent" with no reason|Tin nhắn ghi "gấp" mà không nói vì sao
i|1|Notes a colleague needs before starting|Ghi chú mà đồng nghiệp cần để bắt đầu
i|2|An email thread you are only copied on|Chuỗi email mà bạn chỉ được gửi kèm
a|1|Start with the easiest to feel progress|Làm việc dễ nhất trước để có đà|Good for energy. Just keep it to ten minutes.|Tốt cho tinh thần. Chỉ nên giới hạn mười phút.
a|0|Do a bit of everything at once|Làm mỗi thứ một chút cùng lúc|Each switch costs attention, and nothing is finished.|Mỗi lần đổi việc là mất tập trung, và chẳng việc nào xong.
a|2|Pick the task that blocks others or cannot wait, and tell the rest when|Chọn việc đang chặn người khác hoặc không thể chờ, và báo giờ cho các việc còn lại|One thing moves, and nobody is left guessing.|Một việc tiến lên, và không ai phải đoán.
t|Loud is not the same as important.|Ồn ào không có nghĩa là quan trọng.

@m1|money|2|trade|Half price today|Hôm nay giảm nửa giá
s|A jacket you never looked for is 50% off. Only today, says the sign. It now costs 60 dollars.|Một chiếc áo khoác bạn chưa từng định mua đang giảm 50%. Biển ghi chỉ hôm nay. Giờ còn 60 đô.
b|About my need|Về nhu cầu của mình|About the sale|Về đợt giảm giá
i|2|It was 120 dollars before|Trước đây giá 120 đô
i|1|I have two jackets already|Mình đã có hai áo khoác
i|2|The offer ends tonight|Tối nay hết giảm
i|1|I would wear it about once a month|Chắc mỗi tháng mình mặc một lần
a|2|Ask: would I buy it at 60 dollars if there were no sign?|Tự hỏi: nếu không có biển giảm giá, mình có mua với 60 đô không?|You judge the jacket, not the discount.|Bạn đánh giá chiếc áo, không phải mức giảm.
a|0|Buy it and save 60 dollars|Mua để tiết kiệm 60 đô|You do not save 60. You spend 60.|Bạn không tiết kiệm 60 đô. Bạn tiêu 60 đô.
a|1|Buy it because you can return it|Mua vì có thể trả lại|Easy to undo in theory. Many of us never go back to the shop.|Về lý thuyết thì dễ làm lại. Nhưng nhiều người không bao giờ quay lại cửa hàng.
t|A discount is a fact about the price, not about your need.|Giảm giá là sự thật về giá tiền, không phải về nhu cầu của bạn.

@m2|money|2|odds|A sure thing|Chắc thắng
s|An old friend offers an investment: 10% every month, guaranteed. He shows you photos of people who already earned.|Một người bạn cũ mời đầu tư: lời 10% mỗi tháng, cam kết chắc chắn. Bạn ấy cho xem ảnh những người đã có lời.
b|Good question|Câu hỏi tốt|Weak comfort|Sự yên tâm yếu
i|1|Who is licensed, and where can I check it?|Ai có giấy phép, và kiểm tra ở đâu?
i|2|He is a nice person|Bạn ấy là người tốt
i|1|Where does the profit come from?|Tiền lời đến từ đâu?
i|2|Many people have joined|Nhiều người tham gia rồi
a|0|Put in a little before the chance is gone|Bỏ vào một ít kẻo lỡ cơ hội|Hurry is part of the offer. That alone is a warning.|Sự hối thúc là một phần của lời mời. Chỉ riêng điều đó đã đáng ngờ.
a|2|Say no for now, and check the company with the official regulator|Tạm từ chối và tra công ty ở cơ quan quản lý chính thức|High profit with no risk is a common sign of fraud.|Lời cao mà không có rủi ro là dấu hiệu lừa đảo thường gặp.
a|1|Ask people in the photos about it|Hỏi những người trong ảnh|Early members may really be paid, with the money of later ones.|Người vào sớm có thể được trả thật, bằng tiền của người vào sau.
t|When someone promises no risk, the risk is hidden, not gone.|Khi ai đó hứa không có rủi ro, rủi ro bị giấu đi chứ không biến mất.

@m3|money|2|split|Where did it go?|Tiền đi đâu hết?
s|Your salary is the same as last year, but this year nothing is left at the end of the month.|Lương bạn vẫn như năm ngoái, nhưng năm nay cuối tháng không còn đồng nào.
b|Same every month|Tháng nào cũng như nhau|Changes with choices|Đổi theo lựa chọn
i|1|Rent|Tiền nhà
i|2|Eating out|Ăn ngoài
i|1|Insurance|Bảo hiểm
i|2|Gifts and clothes|Quà và quần áo
a|1|Stop buying coffee|Ngừng mua cà phê|It may help, but you are guessing where the hole is.|Có thể giúp, nhưng bạn đang đoán lỗ thủng nằm ở đâu.
a|2|Sort one month of spending into boxes and compare with last year|Chia chi tiêu một tháng thành nhóm và so với năm ngoái|The box that grew is where to look.|Nhóm nào phình ra thì nhìn vào nhóm đó.
a|0|Promise to spend less from now on|Hứa từ nay tiêu ít lại|A wish without a number is hard to keep.|Lời hứa không có con số thì khó giữ.
t|Measure before you cut.|Đo trước khi cắt.

@m4|money|2|total|The cheap printer|Máy in giá rẻ
s|Printer A costs 60 dollars, and ink costs 10 cents a page. Printer B costs 150 dollars, and ink costs 2 cents a page. You print 100 pages a month.|Máy in A giá 60 đô, mực 10 xu một trang. Máy B giá 150 đô, mực 2 xu một trang. Mỗi tháng bạn in 100 trang.
o|Order the way to compare|Xếp các bước so sánh
i||Decide how long I will use it: two years|Xác định dùng bao lâu: hai năm
i||Count the pages: 2,400|Tính số trang: 2.400
i||Add ink: A 240 dollars, B 48 dollars|Cộng tiền mực: A 240 đô, B 48 đô
i||Compare totals: A 300 dollars, B 198 dollars|So tổng: A 300 đô, B 198 đô
a|0|A, because it is 90 dollars cheaper|Máy A, vì rẻ hơn 90 đô|Cheaper only on the day you buy it.|Chỉ rẻ hơn vào ngày mua.
a|2|B, if I really print that much|Máy B, nếu mình thật sự in nhiều vậy|It saves about 102 dollars in two years, and you checked the condition.|Tiết kiệm khoảng 102 đô sau hai năm, và bạn đã kiểm tra điều kiện.
a|1|B, because expensive things last longer|Máy B, vì đồ đắt thì bền hơn|The right pick here, but the reason is only a hope.|Chọn đúng trong trường hợp này, nhưng lý do chỉ là hy vọng.
t|Compare what you pay over its life, not on the first day.|Hãy so số tiền trả trong suốt thời gian dùng, không phải ngày đầu tiên.

@m5|money|2|other|Splitting the bill|Chia hóa đơn
s|Dinner for five. Two people had only soup. Someone says: "Let's just divide it by five!"|Bữa tối năm người. Hai người chỉ ăn súp. Có người nói: "Chia đều năm cho lẹ!"
b|Seen by the big eaters|Từ phía người ăn nhiều|Seen by the soup eaters|Từ phía người ăn súp
i|1|Equal is simple and friendly|Chia đều vừa gọn vừa thân
i|2|Equal means paying for others|Chia đều là trả tiền cho người khác
i|2|It is awkward to say something|Lên tiếng thì ngại
i|1|I did not notice who ate what|Mình không để ý ai ăn gì
a|2|"Two of us only had soup. Shall those two pay for the soup, and we split the rest?"|"Có hai bạn chỉ ăn súp. Hai bạn trả phần súp, còn lại mình chia nhé?"|You say aloud what is hard for them to say.|Bạn nói giúp điều mà họ khó mở lời.
a|0|Pay and say it was unfair afterwards|Trả rồi sau đó nói là không công bằng|After the bill, nobody can fix it.|Trả xong rồi thì không ai sửa được nữa.
a|1|Agree, it is only a few dollars|Đồng ý, có mấy đô thôi|Easy for you. It may not be a small sum for everyone.|Với bạn thì nhẹ. Nhưng không phải ai cũng thấy số đó là nhỏ.
t|Equal and fair are two different words.|Bằng nhau và công bằng là hai từ khác nhau.

@n1|news|3|proof|Miracle leaf|Chiếc lá thần kỳ
s|A video with two million views says: "This leaf cures diabetes. Doctors hide it from you."|Một video hai triệu lượt xem nói: "Lá này chữa khỏi tiểu đường. Bác sĩ giấu bạn."
b|Would count as evidence|Có thể là bằng chứng|Would not|Không phải bằng chứng
i|2|Two million views|Hai triệu lượt xem
i|1|A trial comparing people who took it with people who did not|Nghiên cứu so sánh người dùng và người không dùng
i|2|One man who feels better|Một người đàn ông thấy khỏe hơn
i|1|Results repeated by another team|Kết quả được một nhóm khác lặp lại
a|0|Share it, it cannot hurt|Chia sẻ, có hại gì đâu|It can hurt if someone stops their medicine.|Có hại, nếu ai đó bỏ thuốc đang uống.
a|1|Ignore it|Bỏ qua|Good for you. Your aunt may still have seen it.|Tốt cho bạn. Nhưng có thể dì của bạn cũng đã xem.
a|2|Look for health agencies on it, and tell family to ask a doctor before changing medicine|Tìm xem cơ quan y tế nói gì, và dặn người nhà hỏi bác sĩ trước khi đổi thuốc|You check the claim and protect the people who may believe it.|Bạn kiểm tra thông tin và bảo vệ những người có thể tin nó.
t|Views count eyes, not truth.|Lượt xem đếm số mắt nhìn, không đếm sự thật.

@n2|news|3|proof|Crime doubled!|Tội phạm tăng gấp đôi!
s|Headline: "Bike theft doubles in our town!" Lower down: it went from 2 to 4 cases in a year.|Tiêu đề: "Trộm xe đạp tăng gấp đôi ở thị trấn ta!" Đọc xuống dưới: từ 2 vụ lên 4 vụ trong một năm.
o|Order the questions a careful reader asks|Xếp các câu hỏi của người đọc kỹ
i||Double of what number?|Gấp đôi của con số nào?
i||Over how long?|Trong bao lâu?
i||What about earlier years?|Những năm trước thì sao?
i||Who gains if I am scared?|Ai có lợi khi mình sợ?
a|2|"True, but two more cases may be chance. Let me see five years."|"Đúng, nhưng thêm hai vụ có thể là ngẫu nhiên. Để xem số liệu năm năm."|You accept the fact and question what it means.|Bạn chấp nhận sự thật và đặt câu hỏi về ý nghĩa của nó.
a|1|"That is a lie."|"Tin này nói dối."|The number is true. It is the picture that misleads.|Con số là thật. Cái gây hiểu lầm là cách vẽ bức tranh.
a|0|"This town is not safe any more."|"Thị trấn này hết an toàn rồi."|A whole feeling built on two bikes.|Cả một cảm giác được dựng trên hai chiếc xe đạp.
t|"Doubled" means little until you know the starting number.|"Gấp đôi" chưa nói lên nhiều cho đến khi biết con số ban đầu.

@n3|news|3|bias|I knew it!|Biết ngay mà!
s|You read an article that says exactly what you have always believed about a politician you dislike.|Bạn đọc một bài báo nói đúng điều bạn vẫn luôn tin về một chính trị gia bạn không thích.
b|Checks the article|Kiểm tra bài báo|Checks only my feelings|Chỉ kiểm tra cảm xúc
i|1|Does it name its sources?|Bài có nêu nguồn không?
i|2|Does it make me feel right?|Nó có làm mình thấy mình đúng không?
i|1|Do papers from the other side report it too?|Báo của phía bên kia có đưa tin không?
i|2|Do my friends like it?|Bạn bè mình có thích nó không?
a|0|Share it with "I told you so"|Chia sẻ kèm câu "Tôi nói rồi mà"|The sweeter the news, the less we check it.|Tin càng ngọt thì ta càng ít kiểm tra.
a|2|Ask: would I believe this if it were about someone I like?|Tự hỏi: nếu bài này nói về người mình quý, mình có tin không?|The same test for both sides keeps you fair.|Cùng một phép thử cho cả hai phía giúp bạn công bằng.
a|1|Read the comments for other views|Đọc bình luận để xem ý kiến khác|Other views help, but comments are often louder than they are informed.|Ý kiến khác có ích, nhưng bình luận thường to tiếng hơn là hiểu biết.
t|Check good news about your side twice.|Tin tốt cho phe mình thì hãy kiểm tra hai lần.

@n4|news|3|fact|The cut video|Đoạn video bị cắt
s|A ten-second clip shows a teacher shouting: "Get out!" The comments ask for her to be fired.|Một đoạn clip mười giây cho thấy một cô giáo hét: "Ra ngoài!" Phần bình luận đòi đuổi việc cô.
b|In the clip|Có trong clip|Not in the clip|Không có trong clip
i|1|She shouted two words|Cô hét hai chữ
i|2|What happened a minute before|Chuyện xảy ra một phút trước đó
i|2|Whether there was danger|Có nguy hiểm gì không
i|1|Some students were near the door|Có vài học sinh gần cửa
a|0|Comment: "Fire her!"|Bình luận: "Đuổi việc đi!"|A person's job, decided by ten seconds.|Công việc của một con người, được quyết định bởi mười giây.
a|1|Defend her: teachers have it hard|Bênh cô: làm giáo viên cực lắm|Kind, but it also fills the gap with a guess.|Tử tế, nhưng câu này cũng lấp chỗ trống bằng suy đoán.
a|2|Wait for the full video or a report before saying anything|Chờ video đầy đủ hoặc bài tường thuật rồi mới nói|Perhaps there was smoke. You leave the empty space empty.|Biết đâu lúc đó có khói. Bạn để chỗ trống được trống.
t|Every clip has a before and an after.|Clip nào cũng có phần trước và phần sau.

@n5|news|3|other|A heated comment|Bình luận nảy lửa
s|Under a post about immigration, someone writes: "People like you ruin this country." You want to answer.|Dưới một bài viết về nhập cư, có người viết: "Loại người như bạn phá nát đất nước này." Bạn muốn đáp lại.
b|Opens a conversation|Mở ra cuộc trò chuyện|Closes it|Đóng lại
i|1|"What worries you most about it?"|"Điều gì khiến bạn lo nhất?"
i|2|"You clearly never went to school."|"Chắc bạn chưa từng đi học."
i|1|"We agree the system should be orderly."|"Mình đồng ý là hệ thống cần trật tự."
i|2|"Typical."|"Đúng kiểu người đó."
a|1|Write a long reply with ten links|Viết câu trả lời dài kèm mười đường dẫn|The facts are good, but the insult was not about facts.|Dữ kiện thì tốt, nhưng lời xúc phạm đâu phải về dữ kiện.
a|2|Decide first: is this person here to talk? If not, leave|Quyết định trước: người này có muốn nói chuyện không? Nếu không thì rời đi|Your time is yours. You may also ask one real question.|Thời gian là của bạn. Bạn cũng có thể hỏi một câu thật lòng.
a|0|Insult them back|Xúc phạm lại|Now there are two of those comments.|Giờ thì có hai bình luận như thế.
t|You do not have to attend every argument you are invited to.|Bạn không cần tham dự mọi cuộc cãi vã được mời.

@s1|self|3|trade|Two job offers|Hai lời mời làm việc
s|Job A pays 15% more, one hour away, with a team you have not met. Job B is close to home, with a boss who teaches well.|Việc A lương cao hơn 15%, cách nhà một tiếng, đội chưa từng gặp. Việc B gần nhà, sếp dạy rất giỏi.
b|Easy to measure|Dễ đo|Easy to forget|Dễ quên
i|1|Salary|Lương
i|2|What I will learn in two years|Mình sẽ học được gì trong hai năm
i|2|Ten hours a week on the road|Mười tiếng mỗi tuần trên đường
i|1|Days of holiday|Số ngày nghỉ phép
a|0|A, more money is more money|Chọn A, nhiều tiền hơn là hơn|You compared one line of a long list.|Bạn mới so sánh một dòng trong một danh sách dài.
a|2|Weigh what matters for the next two years, then ask to meet team A|Cân điều quan trọng cho hai năm tới, rồi xin gặp đội A|You compare on your own terms and fill the biggest gap.|Bạn so sánh theo tiêu chí của mình và lấp khoảng trống lớn nhất.
a|1|B, because it feels right|Chọn B, vì thấy hợp|Feelings carry information. Try to name what this one knows.|Cảm giác cũng chứa thông tin. Hãy thử gọi tên điều nó biết.
t|What is easy to count is not always what counts.|Thứ dễ đếm chưa chắc là thứ đáng kể.

@s2|self|3|odds|The small lump|Cục u nhỏ
s|You find a small lump under your skin. An internet search shows frightening pictures.|Bạn thấy một cục u nhỏ dưới da. Tìm trên mạng thì hiện ra toàn hình đáng sợ.
o|Order a calm response|Xếp một cách phản ứng bình tĩnh
i||Breathe, and close the picture search|Thở, và đóng trang tìm hình lại
i||Write down when I found it and if it changes|Ghi lại phát hiện khi nào và có thay đổi không
i||Book a doctor's visit|Đặt lịch khám bác sĩ
i||Go sooner if it grows fast, hurts or I feel ill|Đi sớm hơn nếu nó lớn nhanh, đau hoặc thấy người không khỏe
a|1|Wait, most lumps are harmless|Cứ chờ, đa số cục u là lành|Most are, but only an examination tells you about yours.|Đa số là vậy, nhưng chỉ có khám mới biết cục của bạn.
a|0|Read more until you find the answer|Đọc tiếp cho tới khi tìm ra đáp án|Search shows what is dramatic, not what is likely.|Kết quả tìm kiếm cho thấy điều gây sốc, không phải điều dễ xảy ra.
a|2|Hold both: probably harmless, and worth a visit this week|Giữ cả hai ý: có lẽ lành tính, và đáng đi khám trong tuần này|A low chance of something serious is still a good reason to check.|Khả năng nghiêm trọng tuy thấp vẫn là lý do tốt để đi khám.
t|"Probably fine" and "let's check" belong in the same sentence.|"Chắc không sao" và "đi kiểm tra nhé" nên đứng chung một câu.

@s3|self|3|root|I have no discipline|Mình không có kỷ luật
s|You planned to run every morning. By the second week you had stopped, for the third time this year.|Bạn định chạy bộ mỗi sáng. Tới tuần thứ hai thì ngừng, lần thứ ba trong năm.
b|About the plan|Về kế hoạch|About blaming myself|Về tự trách
i|1|I go to bed at one|Mình đi ngủ lúc một giờ
i|2|I am just lazy|Mình lười thôi
i|1|Every day was too much to start with|Ngày nào cũng chạy là quá nhiều khi mới bắt đầu
i|2|Other people can do it|Người khác làm được mà
a|2|Make it smaller: ten minutes, twice a week, after work|Thu nhỏ lại: mười phút, hai lần một tuần, sau giờ làm|You change the plan to fit your real day.|Bạn sửa kế hoạch cho vừa với ngày thật của mình.
a|0|Try the same plan with more willpower|Làm lại y kế hoạch cũ, cố gắng hơn|Same plan, same week two.|Kế hoạch cũ thì tuần thứ hai cũng như cũ.
a|1|Find a running partner|Tìm người chạy cùng|Company helps a lot. Check the bedtime as well.|Có bạn thì dễ hơn nhiều. Nhưng cũng nên xem lại giờ ngủ.
t|If a plan fails three times, look at the plan.|Nếu kế hoạch hỏng ba lần, hãy xem lại kế hoạch.

@s4|self|3|odds|Changing your mind|Đổi ý
s|For years you told everyone that night owls are just undisciplined. Today you read good research: body clocks differ, partly by genes.|Nhiều năm qua bạn vẫn nói người thức khuya là do thiếu kỷ luật. Hôm nay bạn đọc nghiên cứu tốt: đồng hồ sinh học mỗi người khác nhau, một phần do gen.
o|Order how a belief is updated|Xếp các bước cập nhật một niềm tin
i||How sure was I before?|Trước đây mình chắc bao nhiêu?
i||How good is this new evidence?|Bằng chứng mới tốt tới đâu?
i||How sure am I now?|Giờ mình chắc bao nhiêu?
i||Whom should I tell?|Mình nên nói lại với ai?
a|1|Keep quiet, and stop saying it|Im lặng và không nói câu đó nữa|You learned, but the friend you teased does not know it.|Bạn đã học được, nhưng người bạn từng bị trêu thì không biết.
a|2|"I was wrong about that. I read something new."|"Chuyện đó mình sai rồi. Mình vừa đọc được điều mới."|It takes one sentence and earns a lot of trust.|Chỉ một câu mà được rất nhiều lòng tin.
a|0|Look for a study that supports your old view|Tìm nghiên cứu ủng hộ quan điểm cũ|If you search for yes, you will find yes.|Đi tìm chữ đúng thì thế nào cũng thấy chữ đúng.
t|Changing your mind is not losing. It is the mind working.|Đổi ý không phải là thua. Đó là bộ óc đang làm việc.

@s5|self|3|stop|The angry evening|Buổi tối giận dữ
s|After a fight with your partner you think: "It is over. I'm moving out." It is 11:30 pm and you have not eaten.|Sau trận cãi nhau với người yêu, bạn nghĩ: "Hết rồi. Mình dọn ra." Lúc đó 11 giờ rưỡi đêm và bạn chưa ăn gì.
b|Can wait until morning|Chờ được tới sáng|Needs doing tonight|Cần làm tối nay
i|1|Deciding about the relationship|Quyết định về mối quan hệ
i|2|Eating something|Ăn chút gì đó
i|2|Saying "I need a break, let's talk tomorrow"|Nói "Mình cần nghỉ, mai nói tiếp nhé"
i|1|Listing everything they did wrong|Liệt kê mọi điều người kia làm sai
a|0|Pack your bag and post about it|Xếp đồ và đăng lên mạng|Hard to undo, and written by the worst hour of the day.|Khó rút lại, và do giờ tệ nhất trong ngày viết ra.
a|1|Talk it through until it is solved|Nói cho ra lẽ tới khi xong|A good wish, but tired people repeat, they do not solve.|Mong muốn tốt, nhưng người mệt thường lặp lại chứ không giải quyết.
a|2|Eat, sleep, and decide by daylight. If you ever feel unsafe, leave and get help now|Ăn, ngủ, rồi quyết định khi trời sáng. Nếu thấy không an toàn thì rời đi và nhờ giúp đỡ ngay|Big decisions deserve a rested mind. Safety is the one exception.|Quyết định lớn xứng đáng có một cái đầu tỉnh táo. Chỉ an toàn là ngoại lệ.
t|Hungry, tired and angry are poor advisers.|Đói, mệt và giận đều là cố vấn tồi.

@k1|stock|2|root|The empty shelf|Kệ hàng trống
s|The system shows 24 boxes of tea. The picker finds none. This is the fourth time this month.|Hệ thống báo còn 24 thùng trà. Nhân viên soạn hàng tìm không thấy thùng nào. Đây là lần thứ tư trong tháng.
o|Order the investigation|Xếp các bước tìm hiểu
i||Check nearby shelves and the returns area|Kiểm tra các kệ gần đó và khu hàng trả
i||Count and correct the number in the system|Đếm và sửa số trên hệ thống
i||Trace the last movements of this item|Truy lại các lần di chuyển gần nhất của mã hàng
i||Fix the step where the scan is skipped|Sửa bước bị bỏ quét mã
a|0|Order 24 more boxes at once|Đặt thêm 24 thùng ngay|If the tea is only on the wrong shelf, you now have 48.|Nếu trà chỉ nằm sai kệ thì giờ bạn có 48 thùng.
a|2|Correct the count, then find the step that creates the error|Sửa số lượng, rồi tìm bước tạo ra sai lệch|Four times means a process, not bad luck.|Bốn lần là do quy trình, không phải xui.
a|1|Count the whole warehouse this weekend|Cuối tuần kiểm kê cả kho|Accurate for a day. Then the same step breaks it again.|Đúng được một ngày. Rồi chính bước đó lại làm sai.
t|A wrong number is a symptom. Look for the scan that was missed.|Con số sai là triệu chứng. Hãy tìm lần quét mã bị bỏ sót.

@k2|stock|2|odds|When to reorder|Khi nào đặt hàng lại
s|You sell about 20 filters a day. New ones take 6 days to arrive. You keep 40 as safety stock.|Mỗi ngày bạn bán khoảng 20 bộ lọc. Hàng mới mất 6 ngày để về. Bạn giữ 40 bộ làm tồn kho an toàn.
o|Build the reorder point|Tính điểm đặt hàng lại
i||Daily sales: 20|Bán mỗi ngày: 20
i||Times the waiting days: 20 x 6 = 120|Nhân với số ngày chờ: 20 x 6 = 120
i||Plus safety stock: 120 + 40 = 160|Cộng tồn kho an toàn: 120 + 40 = 160
i||Order when 160 are left|Đặt hàng khi còn 160
a|1|Order at 120, that covers the six days|Đặt khi còn 120, đủ cho sáu ngày|Right on an average day. One busy day or late truck uses up the cushion.|Đúng với ngày trung bình. Một ngày đông khách hay xe trễ là ăn hết phần dự phòng.
a|2|Order at 160, and check again if sales or waiting time change|Đặt khi còn 160, và tính lại nếu sức bán hoặc thời gian chờ thay đổi|The safety stock is there for surprises, not for the plan.|Tồn kho an toàn dành cho bất ngờ, không phải cho kế hoạch.
a|0|Order when the shelf looks low|Đặt khi thấy kệ vơi|By then six days of waiting have not even begun.|Lúc đó thì sáu ngày chờ còn chưa bắt đầu.
t|Reorder point = daily demand x lead time + safety stock.|Điểm đặt hàng lại = nhu cầu mỗi ngày x thời gian chờ hàng + tồn kho an toàn.

@k3|stock|2|split|A crowded warehouse|Kho chật cứng
s|The warehouse is 95% full. The team wants to rent a second one.|Kho đã đầy 95%. Cả nhóm muốn thuê thêm một kho nữa.
b|Moves often|Xuất kho thường xuyên|Sleeps on the shelf|Nằm yên trên kệ
i|1|Phone cases, 300 orders a week|Ốp điện thoại, 300 đơn mỗi tuần
i|2|Cases for a phone from five years ago|Ốp cho mẫu máy năm năm trước
i|2|Christmas boxes in March|Hộp Giáng sinh vào tháng Ba
i|1|Chargers, 180 orders a week|Củ sạc, 180 đơn mỗi tuần
a|0|Rent now, space is always useful|Thuê ngay, có chỗ thì lúc nào cũng tốt|You would pay rent for goods that nobody buys.|Bạn sẽ trả tiền thuê cho thứ không ai mua.
a|1|Stack higher|Xếp cao hơn|It buys a few weeks. Check the safety limits first.|Được thêm vài tuần. Nhớ kiểm tra giới hạn an toàn trước.
a|2|Sort items by how fast they move, clear the sleepers, then measure again|Phân loại theo tốc độ xuất kho, xả hàng nằm lâu, rồi đo lại|You may already own the space you want to rent.|Có thể bạn đã có sẵn chỗ mà mình định thuê.
t|Before you rent more space, ask what is living in it.|Trước khi thuê thêm chỗ, hãy hỏi thứ gì đang ở trong đó.

@k4|stock|3|flow|The faster packer|Đóng gói nhanh hơn
s|Picking handles 100 orders an hour, packing 60, loading 90. A salesperson offers a machine that doubles picking speed.|Khâu lấy hàng xử lý 100 đơn mỗi giờ, đóng gói 60, xếp xe 90. Có người chào bán máy giúp lấy hàng nhanh gấp đôi.
o|Order from slowest to fastest today|Xếp từ chậm nhất tới nhanh nhất hôm nay
i||Packing: 60|Đóng gói: 60
i||Loading: 90|Xếp xe: 90
i||Picking: 100|Lấy hàng: 100
a|2|Improve packing first, because it limits every order|Cải thiện đóng gói trước, vì nó giới hạn mọi đơn|At 60 an hour, nothing else can make the day faster.|Khi đóng gói chỉ 60 đơn mỗi giờ, không khâu nào khác làm ngày nhanh hơn được.
a|0|Buy the machine, faster is better|Mua máy, nhanh hơn là tốt hơn|More orders will wait in front of packing.|Sẽ có thêm nhiều đơn nằm chờ trước khâu đóng gói.
a|1|Move two pickers to packing for a week|Chuyển hai người lấy hàng sang đóng gói một tuần|A cheap and clever test. Watch that picking stays above packing.|Một phép thử rẻ và khéo. Nhớ giữ khâu lấy hàng nhanh hơn đóng gói.
t|The slowest step sets the speed of the whole line.|Bước chậm nhất quyết định tốc độ của cả dây chuyền.

@k5|stock|3|proof|The average lies|Con số trung bình
s|Report: "Average delivery time is 2 days." But complaints about late parcels are growing.|Báo cáo: "Thời gian giao hàng trung bình là 2 ngày." Nhưng than phiền giao trễ ngày càng nhiều.
b|Shows the problem|Cho thấy vấn đề|Hides it|Che vấn đề đi
i|2|One average for all regions|Một số trung bình cho mọi khu vực
i|1|Share of orders that arrived on the promised day|Tỷ lệ đơn đến đúng ngày đã hứa
i|1|The slowest tenth of orders|Một phần mười đơn chậm nhất
i|2|The best week of the year|Tuần tốt nhất trong năm
a|1|Answer complaints more kindly|Trả lời khiếu nại tử tế hơn|Worth doing, but the parcels are still late.|Nên làm, nhưng gói hàng vẫn trễ.
a|0|The numbers are good, customers exaggerate|Số liệu tốt, khách nói quá thôi|Nine parcels in 1 day and one in 11 days also make an average of 2.|Chín gói giao trong 1 ngày và một gói 11 ngày cũng cho trung bình là 2.
a|2|Split the number by region and look at the slowest orders|Tách con số theo khu vực và xem những đơn chậm nhất|Now you can see who is waiting.|Giờ bạn thấy được ai đang phải chờ.
t|An average describes nobody. Ask about the ones at the end of the line.|Số trung bình không mô tả ai cả. Hãy hỏi về những người ở cuối hàng.

@y1|supply|2|total|The cheaper supplier|Nhà cung cấp rẻ hơn
s|Supplier A: 10 dollars each, 1% faulty. Supplier B: 9 dollars each, 12% faulty, and you pay 1 dollar shipping each. A ships free.|Nhà cung cấp A: 10 đô một cái, 1% lỗi. Nhà cung cấp B: 9 đô một cái, 12% lỗi, và bạn trả 1 đô phí ship mỗi cái. A miễn phí ship.
o|Order the comparison|Xếp các bước so sánh
i||Add shipping: A 10 dollars, B 10 dollars|Cộng phí ship: A 10 đô, B 10 đô
i||Count the good ones in 100: A 99, B 88|Đếm hàng tốt trong 100 cái: A 99, B 88
i||Cost of one good item: A about 10.10, B about 11.36|Giá một món hàng tốt: A khoảng 10,10, B khoảng 11,36
i||Add the time spent on returns|Cộng thêm thời gian xử lý hàng trả
a|0|B, it is 10% cheaper|Chọn B, rẻ hơn 10%|Only on the quote. Each good item costs more.|Chỉ rẻ trên báo giá. Tính theo món hàng tốt thì đắt hơn.
a|2|A, and show B the numbers in case quality improves|Chọn A, và gửi B các con số để họ cải thiện chất lượng|You decide by real cost and keep a door open.|Bạn quyết định theo chi phí thật và vẫn để ngỏ cánh cửa.
a|1|A, we have always used them|Chọn A, xưa nay vẫn dùng|The choice fits today's numbers, but habit will not notice when they change.|Lựa chọn này hợp với số liệu hôm nay, nhưng thói quen sẽ không nhận ra khi số liệu thay đổi.
t|Compare the cost of one good item in your hands.|Hãy so giá của một món hàng tốt khi đã cầm trên tay.

@y2|supply|3|flow|The wave|Con sóng đơn hàng
s|Shop sales rise 5%. The shop orders 10% more to be safe, the distributor 20% more, the factory plans 40% more.|Cửa hàng bán tăng 5%. Cửa hàng đặt thêm 10% cho chắc, nhà phân phối đặt thêm 20%, nhà máy lên kế hoạch thêm 40%.
o|Order from the customer back to the factory|Xếp từ khách hàng ngược về nhà máy
i||Customers buy 5% more|Khách mua thêm 5%
i||The shop orders 10% more|Cửa hàng đặt thêm 10%
i||The distributor orders 20% more|Nhà phân phối đặt thêm 20%
i||The factory plans 40% more|Nhà máy lên kế hoạch thêm 40%
a|1|The factory should refuse big orders|Nhà máy nên từ chối đơn lớn|It protects the factory but not the shop, and nobody learns the real demand.|Cách này bảo vệ nhà máy chứ không giúp cửa hàng, và không ai biết nhu cầu thật.
a|0|Hire more workers at the factory|Tuyển thêm công nhân cho nhà máy|You would staff for a wave, and then it goes out.|Bạn tuyển người cho một con sóng, rồi sóng rút.
a|2|Share the shop's daily sales with everyone in the chain|Chia sẻ doanh số bán mỗi ngày của cửa hàng cho cả chuỗi|Each link sees 5%, not the echo of the link before.|Mỗi mắt xích thấy con số 5%, không phải tiếng vọng của mắt xích trước.
t|This is the bullwhip effect. Real sales data calms it.|Đây là hiệu ứng roi da (bullwhip). Dữ liệu bán hàng thật giúp nó dịu lại.

@y3|supply|3|trade|All eggs in one port|Trứng để chung một cảng
s|One factory makes all your screens, at the best price. A storm has just closed its port for two weeks.|Một nhà máy làm toàn bộ màn hình cho bạn với giá tốt nhất. Một cơn bão vừa đóng cửa cảng của họ hai tuần.
b|Do this week|Làm trong tuần này|Do for the future|Làm cho tương lai
i|1|Check how many days of stock are left|Kiểm tra tồn kho còn mấy ngày
i|2|Test and approve a second supplier|Thử và duyệt nhà cung cấp thứ hai
i|1|Tell customers which orders may be late|Báo khách đơn nào có thể trễ
i|2|Decide how much safety stock each part needs|Quyết định mỗi linh kiện cần bao nhiêu tồn kho an toàn
a|2|Give important orders the stock first, then add a second source for critical parts|Ưu tiên hàng cho đơn quan trọng, rồi thêm nguồn thứ hai cho linh kiện thiết yếu|You handle today and pay a little to be ready for tomorrow.|Bạn xử lý hôm nay và trả thêm một chút để sẵn sàng cho ngày mai.
a|0|Storms are rare, change nothing|Bão hiếm lắm, không cần đổi gì|This storm, perhaps. But strikes, fires and shortages also exist.|Bão này thì có thể. Nhưng còn đình công, hỏa hoạn và thiếu hàng.
a|1|Find two suppliers for every part|Mỗi linh kiện tìm hai nhà cung cấp|Safe but costly. A screw is not a screen.|An toàn nhưng tốn kém. Con ốc đâu phải màn hình.
t|Pay for safety where a gap would stop everything.|Hãy trả tiền cho sự an toàn ở nơi mà thiếu một món là dừng tất cả.

@y4|supply|2|top|The late container|Container về trễ
s|A container with 200 orders is five days late. You must write to the customers.|Một container có 200 đơn hàng về trễ năm ngày. Bạn phải viết thư cho khách.
o|Order the message|Sắp xếp nội dung thư
i||Your order will arrive on 14 May, five days late|Đơn của bạn sẽ đến ngày 14 tháng 5, trễ năm ngày
i||We are sorry about this|Chúng tôi xin lỗi vì việc này
i||The ship was delayed at the port|Tàu bị chậm ở cảng
i||You can wait, change or cancel here|Bạn có thể chờ, đổi hoặc hủy tại đây
a|1|Write only to customers who ask|Chỉ viết cho khách nào hỏi|Less work today, more angry calls on Friday.|Hôm nay đỡ việc, thứ Sáu nhiều cuộc gọi giận dữ hơn.
a|2|Write to all today, with the new date in the first line|Hôm nay viết cho tất cả, ngày mới nằm ở dòng đầu|People can plan around a date, even a late one.|Người ta có thể sắp xếp theo một ngày cụ thể, dù là ngày trễ.
a|0|Wait until you are completely sure|Chờ tới khi chắc chắn hoàn toàn|By then they already know, and not from you.|Lúc đó họ đã biết rồi, mà không phải từ bạn.
t|Bad news early is service. Bad news late is a surprise.|Tin xấu báo sớm là phục vụ. Tin xấu báo muộn là cú sốc.

@y5|supply|3|other|Sales against the warehouse|Kinh doanh và kho
s|Sales promised a customer delivery tomorrow. The warehouse says it needs two days. Both teams are upset.|Bộ phận kinh doanh hứa giao cho khách ngày mai. Kho nói cần hai ngày. Cả hai bên đều bực.
b|Sales cares about|Kinh doanh quan tâm|The warehouse cares about|Kho quan tâm
i|1|Not losing the customer|Không mất khách
i|2|Not making mistakes in a hurry|Không sai sót vì vội
i|2|Being asked before a promise is made|Được hỏi trước khi hứa
i|1|Keeping their word|Giữ lời đã hứa
a|0|Tell the warehouse to work late|Bảo kho làm thêm giờ|It works once, and the same promise comes back next week.|Được một lần, rồi tuần sau lại có lời hứa y như vậy.
a|1|Tell sales to call the customer and apologize|Bảo kinh doanh gọi xin lỗi khách|Honest, but first see if part of the order can go tomorrow.|Thành thật, nhưng hãy xem thử có giao trước một phần được không.
a|2|Send what is ready tomorrow, then agree on delivery times both teams can promise|Mai giao phần đã sẵn sàng, rồi cùng thống nhất thời gian giao mà cả hai bên hứa được|It helps this customer and removes the next fight.|Vừa giúp vị khách này, vừa tránh trận cãi tiếp theo.
t|Two teams in conflict often share one missing rule.|Hai bộ phận xung đột thường là vì thiếu chung một quy tắc.
`;
