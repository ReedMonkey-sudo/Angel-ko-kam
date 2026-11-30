import db from "@/config/db/index";
import logger from "@/config/logger";
import {
  communityPost,
  communityComment,
  communityPostVote,
  communityCommentVote,
  communityRoom,
} from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedCommunity(ctx: SeedContext): Promise<void> {
    const aliceId = ctx.userMap.get("alice_smith")!;
    const bobId = ctx.userMap.get("bob_johnson")!;
    const charlieId = ctx.userMap.get("charlie_brown")!;
    const davidId = ctx.userMap.get("david_wilson")!;
    const emilyId = ctx.userMap.get("emily_davis")!;
    const sophiaId = ctx.userMap.get("sophia_patel")!;
    const priyaId = ctx.userMap.get("priya_sharma")!;
    const hankId = ctx.userMap.get("hank_taylor")!;
    const ivyId = ctx.userMap.get("ivy_thomas")!;
    const jackId = ctx.userMap.get("jack_white")!;
    const noraId = ctx.userMap.get("nora_jones")!;
    const penelopeId = ctx.userMap.get("penelope_cruz")!;
    const quinnId = ctx.userMap.get("quinn_harley")!;
    const rachelId = ctx.userMap.get("rachel_green")!;
    const lunaId = ctx.userMap.get("luna_morgan")!;
    const oscarId = ctx.userMap.get("oscar_wilde")!;
    const georgeId = ctx.userMap.get("george_resort_owner")!;
    const miaId = ctx.userMap.get("mia_anderson")!;
    const leoId = ctx.userMap.get("leo_garcia")!;
    const zaraId = ctx.userMap.get("zara_khan")!;
    const ethanId = ctx.userMap.get("ethan_hunt")!;
    const chloeId = ctx.userMap.get("chloe_bennett")!;
    const ryanId = ctx.userMap.get("ryan_cooper")!;

    // 33. Seed Community Rooms
    logger.info("🏛️ Seeding community room...");
    const roomResult = await db.insert(communityRoom).values([
      { name: "General Discussion", topic: "Community room for wedding planning, venue recommendations, catering, photography, budgets and success stories.", createdBy: aliceId },
    ]).returning({ id: communityRoom.id });

    const generalRoomId = roomResult[0]!.id;

    // 33.5. Seed Community Posts
    logger.info("📝 Seeding community posts...");
    const postResult = await db.insert(communityPost).values([
      { roomId: generalRoomId, title: "6-month wedding checklist that saved our sanity", description: "We started planning with only 6 months to go. Here is the exact week-by-week checklist we followed, from venue hunting to final fittings. Hope it helps someone!", imageUrl: "https://images.unsplash.com/photo-1519741497674-611481863552", createdBy: aliceId },
      { roomId: generalRoomId, title: "Review: Grand Palace Ballroom", description: "Attended a wedding at the Grand Palace Ballroom last month. The chandeliers and marble floors were stunning, but parking was tight. Would recommend for 200+ guest weddings.", imageUrl: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3", createdBy: hankId },
      { roomId: generalRoomId, title: "Best Thakali khana set for weddings in Kathmandu?", description: "We are torn between two caterers for our wedding in Baisakh. Anyone tried Kathmandu Spices & Buffet? How was the dal-bhat-tarkari quality?", createdBy: penelopeId },
      { roomId: generalRoomId, title: "Tips for getting natural candid shots", description: "After our engagement shoot, we learned that ignoring the camera is a skill! Our photographer told us to keep talking and laughing between poses. The candids came out way better than the posed ones.", imageUrl: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc", createdBy: rachelId },
      { roomId: generalRoomId, title: "How we cut our budget by 30%", description: "Biggest savings: off-season dates, a la carte catering instead of buffet, and skipping printed invitations in favour of digital ones. Sharing our full breakdown below!", createdBy: priyaId },
      { roomId: generalRoomId, title: "New here - engaged and overwhelmed!", description: "Hi everyone! We just got engaged in Pokhara and have no idea where to start. Any beginner-friendly advice would mean the world to us.", createdBy: miaId },
      { roomId: generalRoomId, title: "Honeymoon in Maldives or Bali?", description: "We have narrowed it down to Maldives and Bali for our June honeymoon. Budget is around $3000 for 6 nights. Looking for honest opinions!", imageUrl: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8", createdBy: lunaId },
      { roomId: generalRoomId, title: "Our wedding was perfect - thank you all!", description: "The tips from this community helped us so much. Our wedding at the lakeside venue went flawlessly, the rain stopped just in time for the ceremony. Posting photos soon!", imageUrl: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6", createdBy: jackId },
      { roomId: generalRoomId, title: "Vendor red flags to watch out for", description: "After a near-miss with a photographer who asked for 80% advance, here is a list of red flags: no written contract, no portfolio dates, vague cancellation policy. Check before you pay!", createdBy: oscarId },
      { roomId: generalRoomId, title: "Outdoor wedding venues near Pokhara", description: "Looking for garden venues with mountain views for a 150-guest wedding in October. Any hidden gems you would recommend?", createdBy: chloeId },
      { roomId: generalRoomId, title: "Vegan menu options that guests loved", description: "We offered a full vegan thali section and even meat-eaters loved it. Sharing the menu items and the caterer who made it happen.", createdBy: zaraId },
      { roomId: generalRoomId, title: "Is a wedding planner worth the cost?", description: "We are debating whether to hire a planner for our 250-guest wedding. The quotes range from $500 to $2000. Worth it or DIY with family help?", createdBy: ryanId },
      { roomId: generalRoomId, title: "Best time of year for a wedding in Nepal?", description: "We are flexible with our date and want good weather, fewer crowds and fair vendor prices. Is there a sweet spot month for weddings here?", createdBy: ethanId },
      { roomId: generalRoomId, title: "Mehendi night ideas that wow your guests", description: "Planning our mehendi night and want it to feel special, not just a sit-down session. Sharing what worked for you - games, henna stations, live music?", imageUrl: "https://images.unsplash.com/photo-1590144662036-33bf0ebd2c7f", createdBy: zaraId },
      { roomId: generalRoomId, title: "DJ or live band? What did you choose?", description: "Our reception budget only covers one of the two. For those who had either - what made the dance floor stay alive till the end?", createdBy: quinnId },
      { roomId: generalRoomId, title: "Budget breakdown: our 100-guest wedding in Pokhara", description: "We tracked every single expense for our 100-guest lakeside wedding. Total came to $8,400. Posting the full category breakdown - happy to answer questions!", createdBy: leoId },
      { roomId: generalRoomId, title: "How did you handle inter-caste/intercultural weddings?", description: "My fiance and I are from different communities and we want both traditions represented beautifully without a 10-day affair. Any advice from couples who managed this?", createdBy: noraId },
      { roomId: generalRoomId, title: "Hiring tips: what to ask vendors before signing", description: "After interviewing 15+ vendors for our wedding, here are the questions we now ask every single one before signing. A few of them saved us from bad decisions!", createdBy: emilyId },
      { roomId: generalRoomId, title: "Our pre-wedding photoshoot spots in Kathmandu", description: "We shot at Boudhanath at sunrise, Durbar Square at golden hour and the Nagarkot viewpoint. Here is what each location looks like in the final photos.", imageUrl: "https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43", createdBy: sophiaId },
      { roomId: generalRoomId, title: "Groom's outfit ideas beyond the sherwani", description: "Grooms of this community - what did you wear? I am debating between a sherwani, a bandhgala suit or something modern. Drop your photos and advice!", imageUrl: "https://images.unsplash.com/photo-1519699047748-de8e457a634e", createdBy: oscarId },
      { roomId: generalRoomId, title: "Dealing with last-minute guest list changes", description: "Three families confirmed yesterday after we had finalised the headcount for the caterer. How do you politely manage late additions without blowing the budget?", createdBy: davidId },
      { roomId: generalRoomId, title: "Recommendations for a small intimate wedding (30 guests)", description: "We want a tiny ceremony - only immediate family and closest friends. Think 30 people max. Venue and catering recommendations for something intimate and classy?", createdBy: rachelId },
      { roomId: generalRoomId, title: "Wedding hashtags - fun or cringe?", description: "My sister insists we create a wedding hashtag so guests can share photos. I think it is cringe. Prove one of us right with your experience!", createdBy: ivyId },
      { roomId: generalRoomId, title: "How we chose our wedding date with the astrologer", description: "We consulted an astrologer for an auspicious date and ended up with a Tuesday in the off-season. The venue gave us a 25% discount and everything was available. Best decision ever.", createdBy: priyaId },
    ]).returning({ id: communityPost.id });

    const checklistPostId = postResult[0]!.id;
    const venueReviewPostId = postResult[1]!.id;
    const thakaliPostId = postResult[2]!.id;
    const candidPostId = postResult[3]!.id;
    const budgetPostId = postResult[4]!.id;
    const engagedPostId = postResult[5]!.id;
    const honeymoonPostId = postResult[6]!.id;
    const successPostId = postResult[7]!.id;
    const redFlagPostId = postResult[8]!.id;
    const outdoorVenuePostId = postResult[9]!.id;
    const veganPostId = postResult[10]!.id;
    const plannerPostId = postResult[11]!.id;
    const weddingSeasonPostId = postResult[12]!.id;
    const mehendiPostId = postResult[13]!.id;
    const djBandPostId = postResult[14]!.id;
    const budgetBreakdownPostId = postResult[15]!.id;
    const interculturalPostId = postResult[16]!.id;
    const vendorHiringPostId = postResult[17]!.id;
    const photoshootPostId = postResult[18]!.id;
    const groomOutfitPostId = postResult[19]!.id;
    const guestListPostId = postResult[20]!.id;
    const intimateWeddingPostId = postResult[21]!.id;
    const hashtagPostId = postResult[22]!.id;
    const astrologerPostId = postResult[23]!.id;

    // 34. Seed Community Comments
    logger.info("💬 Seeding community comments...");
    const commentResult = await db.insert(communityComment).values([
      { postId: checklistPostId, userId: hankId, description: "Bookmarked! The final-fittings reminder at week 20 is exactly what we missed." },
      { postId: checklistPostId, userId: ivyId, description: "Thanks for sharing! Did you hire vendors before or after locking the venue?" },
      { postId: checklistPostId, userId: aliceId, description: "We locked the venue first, then everything else followed much faster.", replyTo: null },
      { postId: venueReviewPostId, userId: bobId, description: "Seconding the parking issue. Arrive 30 mins early if you drive there." },
      { postId: thakaliPostId, userId: oscarId, description: "Kathmandu Spices is excellent! Their gundruk ko achar is the star." },
      { postId: thakaliPostId, userId: penelopeId, description: "That settles it, booking a tasting with them this week!", replyTo: null },
      { postId: candidPostId, userId: quinnId, description: "Such a good tip. Our best shots were also between poses." },
      { postId: budgetPostId, userId: emilyId, description: "The a-la-carte tip is gold. We saved ~$400 doing the same." },
      { postId: engagedPostId, userId: noraId, description: "Congratulations! Start with the guest list and the date - everything else follows." },
      { postId: engagedPostId, userId: lunaId, description: "Welcome! Feel free to ask anything, this community is super helpful.", replyTo: null },
      { postId: honeymoonPostId, userId: ethanId, description: "Bali is better value, but Maldives wins for pure relaxation. Depends what you want!" },
      { postId: successPostId, userId: leoId, description: "Congratulations! The lakeside ceremony sounds magical." },
      { postId: redFlagPostId, userId: sophiaId, description: "Adding one: never pay the full amount before the event day." },
      { postId: outdoorVenuePostId, userId: georgeId, description: "Check out Himalayan Luxury Resort - the gardens are unbeatable in October." },
      { postId: veganPostId, userId: jackId, description: "Would love that menu list! Sending you a DM." },
      { postId: plannerPostId, userId: rachelId, description: "For 250 guests, a planner is worth it. Ours handled 3 crisis in one afternoon." },
      { postId: weddingSeasonPostId, userId: georgeId, description: "October to mid-November is unbeatable for outdoor events - crisp air and clear mountain views." },
      { postId: weddingSeasonPostId, userId: miaId, description: "We married in Mangsir and the weather was absolutely perfect for a garden ceremony." },
      { postId: weddingSeasonPostId, userId: ethanId, description: "Good point about avoiding the monsoon - adding that to our shortlist criteria!", replyTo: null },
      { postId: mehendiPostId, userId: noraId, description: "Let the groom's side join the mehendi - it turned into the most fun evening of our pre-wedding events." },
      { postId: mehendiPostId, userId: sophiaId, description: "We had a henna artist with a booking queue plus a small live band. Guests still talk about it." },
      { postId: djBandPostId, userId: jackId, description: "Live band for the ceremony, DJ for the reception. Best of both worlds if you can stretch the budget." },
      { postId: djBandPostId, userId: quinnId, description: "That is exactly what we are leaning toward now. Thanks for the nudge!", replyTo: null },
      { postId: djBandPostId, userId: ryanId, description: "DJ Marco from Beats & Rhythms kept 400 guests dancing. Worth every rupee." },
      { postId: budgetBreakdownPostId, userId: davidId, description: "The a la carte catering tip again - can confirm it works from our wedding too." },
      { postId: budgetBreakdownPostId, userId: aliceId, description: "Would love the full breakdown spreadsheet if you are sharing!" },
      { postId: interculturalPostId, userId: ivyId, description: "Both sides brought one ritual each to our wedding and it was the most beautiful fusion." },
      { postId: interculturalPostId, userId: penelopeId, description: "The haldi + mehendi combined ceremony was the highlight of our reception night." },
      { postId: vendorHiringPostId, userId: oscarId, description: "Always ask for a written contract before paying any deposit. Non-negotiable." },
      { postId: vendorHiringPostId, userId: sophiaId, description: "Yes! And read the cancellation clause twice - that is where the surprises hide.", replyTo: null },
      { postId: photoshootPostId, userId: rachelId, description: "Boudhanath at sunrise gave us the most peaceful candid shots. Highly recommended." },
      { postId: photoshootPostId, userId: hankId, description: "The Durbar Square golden hour shots were our favourite too. Great taste!" },
      { postId: groomOutfitPostId, userId: ethanId, description: "Rented a pastel bandhgala for the reception - it was a huge hit with the guests." },
      { postId: groomOutfitPostId, userId: georgeId, description: "Sherwani for the ceremony, suit for the sangeet. You get two looks without looking samey." },
      { postId: guestListPostId, userId: bobId, description: "We kept a buffer list of 10 and it saved us three times. Highly recommend it." },
      { postId: guestListPostId, userId: davidId, description: "The buffer list is genius - stealing that for our own wedding!", replyTo: null },
      { postId: intimateWeddingPostId, userId: miaId, description: "A lake-facing resort with 30 guests was magical and way more affordable than we expected." },
      { postId: intimateWeddingPostId, userId: aliceId, description: "Small weddings let you splurge on the details - the flowers alone made ours unforgettable." },
      { postId: hashtagPostId, userId: charlieId, description: "We did #HankAndLunaSayIDo and guests actually used it. Cringe at first, gold later." },
      { postId: hashtagPostId, userId: noraId, description: "Cringe until the photos come out - then it is gold. Do it." },
      { postId: astrologerPostId, userId: georgeId, description: "The astrologer gave us a Tuesday too - the venue was half price. Win-win." },
      { postId: astrologerPostId, userId: priyaId, description: "We picked two astrologer-approved dates and let the venue availability decide between them.", replyTo: null },
      // Candid shots post - many comments (nested replies added in a second batch)
      { postId: candidPostId, userId: hankId, description: "We tried this during our engagement shoot and the in-between laughs are our favourite photos by far." },
      { postId: candidPostId, userId: sophiaId, description: "Our photographer played our favourite songs during the shoot - natural smiles guaranteed." },
      { postId: candidPostId, userId: ethanId, description: "Best tip I have read here - every posed shot of ours looks stiff in comparison." },
      { postId: candidPostId, userId: georgeId, description: "As a venue owner I watch couples over-pose at sunset every weekend - this tip is gold." },
      { postId: candidPostId, userId: oscarId, description: "Tell the photographer to keep shooting during outfit changes - those moments are the realest." },
      { postId: candidPostId, userId: davidId, description: "Also have the couple walk towards each other instead of staring at the lens. Instant candids." },
      { postId: candidPostId, userId: ivyId, description: "Between-poses is where the magic happens, 100%. Wish we had known this earlier." },
    ]).returning({ id: communityComment.id });

    const comment1Id = commentResult[0]!.id;
    const comment2Id = commentResult[1]!.id;
    const comment3Id = commentResult[2]!.id;
    const comment4Id = commentResult[3]!.id;
    const comment5Id = commentResult[4]!.id;
    const comment6Id = commentResult[5]!.id;
    const comment7Id = commentResult[6]!.id;
    const comment8Id = commentResult[7]!.id;
    const comment9Id = commentResult[8]!.id;
    const comment10Id = commentResult[9]!.id;
    const comment11Id = commentResult[10]!.id;
    const comment12Id = commentResult[11]!.id;
    const comment13Id = commentResult[12]!.id;
    const comment14Id = commentResult[13]!.id;
    const comment15Id = commentResult[14]!.id;
    const comment16Id = commentResult[15]!.id;
    const comment17Id = commentResult[16]!.id;
    const comment18Id = commentResult[17]!.id;
    const comment19Id = commentResult[18]!.id;
    const comment20Id = commentResult[19]!.id;
    const comment21Id = commentResult[20]!.id;
    const comment22Id = commentResult[21]!.id;
    const comment23Id = commentResult[22]!.id;
    const comment24Id = commentResult[23]!.id;
    const comment25Id = commentResult[24]!.id;
    const comment26Id = commentResult[25]!.id;
    const comment27Id = commentResult[26]!.id;
    const comment28Id = commentResult[27]!.id;
    const comment29Id = commentResult[28]!.id;
    const comment30Id = commentResult[29]!.id;
    const comment31Id = commentResult[30]!.id;
    const comment32Id = commentResult[31]!.id;
    const comment33Id = commentResult[32]!.id;
    const comment34Id = commentResult[33]!.id;
    const comment35Id = commentResult[34]!.id;
    const comment36Id = commentResult[35]!.id;
    const comment37Id = commentResult[36]!.id;
    const comment38Id = commentResult[37]!.id;
    const comment39Id = commentResult[38]!.id;
    const comment40Id = commentResult[39]!.id;
    const comment41Id = commentResult[40]!.id;
    const comment42Id = commentResult[41]!.id;
    const comment43Id = commentResult[42]!.id;
    const comment44Id = commentResult[43]!.id;
    const comment45Id = commentResult[44]!.id;
    const comment46Id = commentResult[45]!.id;
    const comment47Id = commentResult[46]!.id;
    const comment48Id = commentResult[47]!.id;
    const comment49Id = commentResult[48]!.id;

    // Nested replies on the candid shots post
    const replyResult = await db.insert(communityComment).values([
      { postId: candidPostId, userId: noraId, description: "That is such a smart trick, adding it to our shoot day plan!", replyTo: comment44Id },
      { postId: candidPostId, userId: jackId, description: "Wait, we did this too and the video candids ended up even better than the photos.", replyTo: comment44Id },
      { postId: candidPostId, userId: zaraId, description: "Agreed! We re-shot our portraits in candid style and kept only those.", replyTo: comment45Id },
      { postId: candidPostId, userId: leoId, description: "Haha, guilty! Our sunset shots are all rigid poses.", replyTo: comment46Id },
      { postId: candidPostId, userId: priyaId, description: "We used this exact advice and our album is 80% candids now. Zero regrets.", replyTo: comment47Id },
      { postId: candidPostId, userId: emilyId, description: "The outfit-change candid of me laughing was literally the best photo of the whole day.", replyTo: comment47Id },
      { postId: candidPostId, userId: bobId, description: "Our photographer said the exact same thing about laughing between poses.", replyTo: comment43Id },
      { postId: candidPostId, userId: chloeId, description: "The songs trick works - we got the most natural reactions during the chorus!", replyTo: comment44Id },
    ]).returning({ id: communityComment.id });

    const reply1Id = replyResult[0]!.id;
    const reply2Id = replyResult[1]!.id;
    const reply3Id = replyResult[2]!.id;
    const reply4Id = replyResult[3]!.id;
    const reply5Id = replyResult[4]!.id;
    const reply6Id = replyResult[5]!.id;
    const reply7Id = replyResult[6]!.id;
    const reply8Id = replyResult[7]!.id;

    // Deepest nesting level (reply on a reply)
    const deepReplyResult = await db.insert(communityComment).values([
      { postId: candidPostId, userId: rachelId, description: "The sunset ones still turned out great - golden hour fixes everything.", replyTo: reply4Id },
    ]).returning({ id: communityComment.id });

    const deepReply1Id = deepReplyResult[0]!.id;

    // 35. Seed Community Votes
    logger.info("🗳️ Seeding community votes...");
    await db.insert(communityPostVote).values([
      // Upvotes on the checklist post
      { userId: hankId, postId: checklistPostId, value: 1 },
      { userId: ivyId, postId: checklistPostId, value: 1 },
      { userId: jackId, postId: checklistPostId, value: 1 },
      { userId: noraId, postId: checklistPostId, value: 1 },
      // Venue review post
      { userId: bobId, postId: venueReviewPostId, value: 1 },
      { userId: davidId, postId: venueReviewPostId, value: 1 },
      { userId: charlieId, postId: venueReviewPostId, value: 1 },
      // Thakali post
      { userId: oscarId, postId: thakaliPostId, value: 1 },
      { userId: jackId, postId: thakaliPostId, value: 1 },
      { userId: zaraId, postId: thakaliPostId, value: 1 },
      // Candid tips post
      { userId: quinnId, postId: candidPostId, value: 1 },
      { userId: lunaId, postId: candidPostId, value: 1 },
      { userId: emilyId, postId: candidPostId, value: 1 },
      // Budget post
      { userId: emilyId, postId: budgetPostId, value: 1 },
      { userId: rachelId, postId: budgetPostId, value: 1 },
      { userId: oscarId, postId: budgetPostId, value: 1 },
      // Engaged post
      { userId: noraId, postId: engagedPostId, value: 1 },
      { userId: lunaId, postId: engagedPostId, value: 1 },
      { userId: chloeId, postId: engagedPostId, value: 1 },
      // Honeymoon post
      { userId: ethanId, postId: honeymoonPostId, value: 1 },
      { userId: miaId, postId: honeymoonPostId, value: 1 },
      // Success post
      { userId: leoId, postId: successPostId, value: 1 },
      { userId: penelopeId, postId: successPostId, value: 1 },
      { userId: aliceId, postId: successPostId, value: 1 },
      // Red flag post
      { userId: sophiaId, postId: redFlagPostId, value: 1 },
      { userId: davidId, postId: redFlagPostId, value: 1 },
      // Outdoor venue post
      { userId: chloeId, postId: outdoorVenuePostId, value: 1 },
      { userId: ryanId, postId: outdoorVenuePostId, value: 1 },
      // Vegan post
      { userId: jackId, postId: veganPostId, value: 1 },
      { userId: zaraId, postId: veganPostId, value: 1 },
      // Planner post - one downvote for balance
      { userId: ryanId, postId: plannerPostId, value: 1 },
      { userId: bobId, postId: plannerPostId, value: -1 },
      // Wedding season post
      { userId: aliceId, postId: weddingSeasonPostId, value: 1 },
      { userId: emilyId, postId: weddingSeasonPostId, value: 1 },
      { userId: georgeId, postId: weddingSeasonPostId, value: 1 },
      { userId: hankId, postId: weddingSeasonPostId, value: 1 },
      { userId: miaId, postId: weddingSeasonPostId, value: 1 },
      { userId: oscarId, postId: weddingSeasonPostId, value: -1 },
      // Mehendi post
      { userId: zaraId, postId: mehendiPostId, value: 1 },
      { userId: priyaId, postId: mehendiPostId, value: 1 },
      { userId: noraId, postId: mehendiPostId, value: 1 },
      { userId: rachelId, postId: mehendiPostId, value: 1 },
      { userId: sophiaId, postId: mehendiPostId, value: 1 },
      // DJ vs band post
      { userId: quinnId, postId: djBandPostId, value: 1 },
      { userId: jackId, postId: djBandPostId, value: 1 },
      { userId: bobId, postId: djBandPostId, value: 1 },
      { userId: ethanId, postId: djBandPostId, value: 1 },
      { userId: ryanId, postId: djBandPostId, value: 1 },
      { userId: chloeId, postId: djBandPostId, value: -1 },
      // Budget breakdown post
      { userId: leoId, postId: budgetBreakdownPostId, value: 1 },
      { userId: davidId, postId: budgetBreakdownPostId, value: 1 },
      { userId: emilyId, postId: budgetBreakdownPostId, value: 1 },
      { userId: hankId, postId: budgetBreakdownPostId, value: 1 },
      { userId: aliceId, postId: budgetBreakdownPostId, value: 1 },
      // Intercultural post
      { userId: noraId, postId: interculturalPostId, value: 1 },
      { userId: penelopeId, postId: interculturalPostId, value: 1 },
      { userId: miaId, postId: interculturalPostId, value: 1 },
      { userId: leoId, postId: interculturalPostId, value: 1 },
      { userId: ivyId, postId: interculturalPostId, value: 1 },
      { userId: jackId, postId: interculturalPostId, value: 1 },
      // Vendor hiring tips post
      { userId: emilyId, postId: vendorHiringPostId, value: 1 },
      { userId: oscarId, postId: vendorHiringPostId, value: 1 },
      { userId: sophiaId, postId: vendorHiringPostId, value: 1 },
      { userId: lunaId, postId: vendorHiringPostId, value: 1 },
      { userId: charlieId, postId: vendorHiringPostId, value: 1 },
      // Photoshoot post
      { userId: sophiaId, postId: photoshootPostId, value: 1 },
      { userId: rachelId, postId: photoshootPostId, value: 1 },
      { userId: davidId, postId: photoshootPostId, value: 1 },
      { userId: hankId, postId: photoshootPostId, value: 1 },
      { userId: zaraId, postId: photoshootPostId, value: 1 },
      // Groom outfit post
      { userId: oscarId, postId: groomOutfitPostId, value: 1 },
      { userId: jackId, postId: groomOutfitPostId, value: 1 },
      { userId: georgeId, postId: groomOutfitPostId, value: 1 },
      { userId: ethanId, postId: groomOutfitPostId, value: 1 },
      { userId: priyaId, postId: groomOutfitPostId, value: 1 },
      // Guest list post
      { userId: davidId, postId: guestListPostId, value: 1 },
      { userId: bobId, postId: guestListPostId, value: 1 },
      { userId: emilyId, postId: guestListPostId, value: 1 },
      { userId: penelopeId, postId: guestListPostId, value: 1 },
      { userId: quinnId, postId: guestListPostId, value: 1 },
      { userId: ryanId, postId: guestListPostId, value: 1 },
      // Intimate wedding post
      { userId: rachelId, postId: intimateWeddingPostId, value: 1 },
      { userId: miaId, postId: intimateWeddingPostId, value: 1 },
      { userId: chloeId, postId: intimateWeddingPostId, value: 1 },
      { userId: aliceId, postId: intimateWeddingPostId, value: 1 },
      { userId: ivyId, postId: intimateWeddingPostId, value: 1 },
      { userId: lunaId, postId: intimateWeddingPostId, value: 1 },
      // Hashtag post
      { userId: ivyId, postId: hashtagPostId, value: 1 },
      { userId: charlieId, postId: hashtagPostId, value: 1 },
      { userId: noraId, postId: hashtagPostId, value: 1 },
      { userId: quinnId, postId: hashtagPostId, value: 1 },
      { userId: oscarId, postId: hashtagPostId, value: -1 },
      // Astrologer post
      { userId: priyaId, postId: astrologerPostId, value: 1 },
      { userId: aliceId, postId: astrologerPostId, value: 1 },
      { userId: georgeId, postId: astrologerPostId, value: 1 },
      { userId: leoId, postId: astrologerPostId, value: 1 },
      { userId: ethanId, postId: astrologerPostId, value: 1 },
      { userId: penelopeId, postId: astrologerPostId, value: 1 },
    ]);

    await db.insert(communityCommentVote).values([
      // Comment-level votes
      { userId: aliceId, commentId: comment1Id, value: 1 },
      { userId: davidId, commentId: comment2Id, value: 1 },
      { userId: emilyId, commentId: comment3Id, value: 1 },
      { userId: hankId, commentId: comment4Id, value: 1 },
      { userId: penelopeId, commentId: comment5Id, value: 1 },
      { userId: quinnId, commentId: comment6Id, value: 1 },
      { userId: rachelId, commentId: comment7Id, value: 1 },
      { userId: priyaId, commentId: comment8Id, value: 1 },
      { userId: miaId, commentId: comment9Id, value: 1 },
      { userId: leoId, commentId: comment10Id, value: 1 },
      { userId: lunaId, commentId: comment11Id, value: 1 },
      { userId: jackId, commentId: comment12Id, value: 1 },
      { userId: aliceId, commentId: comment13Id, value: 1 },
      { userId: georgeId, commentId: comment14Id, value: 1 },
      { userId: hankId, commentId: comment15Id, value: 1 },
      { userId: charlieId, commentId: comment16Id, value: 1 },
      // Comment-level votes on new posts
      { userId: ivyId, commentId: comment17Id, value: 1 },
      { userId: leoId, commentId: comment18Id, value: 1 },
      { userId: davidId, commentId: comment19Id, value: 1 },
      { userId: lunaId, commentId: comment20Id, value: 1 },
      { userId: emilyId, commentId: comment21Id, value: 1 },
      { userId: oscarId, commentId: comment22Id, value: 1 },
      { userId: ivyId, commentId: comment23Id, value: 1 },
      { userId: miaId, commentId: comment24Id, value: 1 },
      { userId: oscarId, commentId: comment25Id, value: 1 },
      { userId: penelopeId, commentId: comment26Id, value: 1 },
      { userId: quinnId, commentId: comment27Id, value: 1 },
      { userId: rachelId, commentId: comment28Id, value: 1 },
      { userId: aliceId, commentId: comment29Id, value: 1 },
      { userId: jackId, commentId: comment30Id, value: 1 },
      { userId: penelopeId, commentId: comment31Id, value: 1 },
      { userId: ethanId, commentId: comment32Id, value: 1 },
      { userId: noraId, commentId: comment33Id, value: 1 },
      { userId: emilyId, commentId: comment34Id, value: 1 },
      { userId: charlieId, commentId: comment35Id, value: 1 },
      { userId: leoId, commentId: comment36Id, value: 1 },
      { userId: davidId, commentId: comment37Id, value: 1 },
      { userId: jackId, commentId: comment38Id, value: 1 },
      { userId: lunaId, commentId: comment39Id, value: 1 },
      { userId: miaId, commentId: comment40Id, value: 1 },
      { userId: sophiaId, commentId: comment41Id, value: 1 },
      { userId: rachelId, commentId: comment42Id, value: 1 },
      // Candid shots post comments
      { userId: hankId, commentId: comment43Id, value: 1 },
      { userId: sophiaId, commentId: comment44Id, value: 1 },
      { userId: ethanId, commentId: comment45Id, value: 1 },
      { userId: georgeId, commentId: comment46Id, value: 1 },
      { userId: oscarId, commentId: comment47Id, value: 1 },
      { userId: davidId, commentId: comment48Id, value: 1 },
      { userId: ivyId, commentId: comment49Id, value: 1 },
      { userId: noraId, commentId: reply1Id, value: 1 },
      { userId: jackId, commentId: reply2Id, value: 1 },
      { userId: zaraId, commentId: reply3Id, value: 1 },
      { userId: leoId, commentId: reply4Id, value: 1 },
      { userId: priyaId, commentId: reply5Id, value: 1 },
      { userId: charlieId, commentId: reply6Id, value: 1 },
      { userId: bobId, commentId: reply7Id, value: 1 },
      { userId: chloeId, commentId: reply8Id, value: 1 },
      { userId: penelopeId, commentId: deepReply1Id, value: 1 },
    ]);

    ctx.generalRoomId = generalRoomId;
    logger.info("✅ Community room, posts, comments and votes seeded successfully");
}