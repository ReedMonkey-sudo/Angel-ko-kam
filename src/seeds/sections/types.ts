// Shared context object threaded through every section seed function.
// It is a STRICT interface (no string index signature) so that TypeScript
// errors on any missing cross-section property.
//
// Only `userMap` and `businessMap` are initialized up-front in the
// orchestrator (required). Every other property is optional because it is
// assigned later by the section that produces it and read by the sections
// that consume it.

export interface SeedContext {
  // ---- Maps (initialized by the orchestrator) ----
  userMap: Map<string, number>;
  businessMap: Map<string, number>;

  // ---- Vendor Category Map (vendor-category.ts -> businesses.ts) ----
  vendorCategoryMap?: Map<string, number>;

  // ---- Currency Map (currency.ts -> event.ts) ----
  currencyMap?: Map<string, number>;

  // ---- Shared Date variables (defined in event.ts, read elsewhere) ----
  now?: Date;
  futureDate?: Date;
  corporateDate?: Date;
  birthdayDate?: Date;
  engagementDate?: Date;
  babyShowerDate?: Date;
  charityGalaDate?: Date;
  newYearDate?: Date;

  // ---- Family IDs (family.ts -> invitation.ts) ----
  smithFamilyId?: number;
  brownFamilyId?: number;
  taylorFamilyId?: number;
  morganFamilyId?: number;
  davisFamilyId?: number;
  sharmaFamilyId?: number;
  garciaFamilyId?: number;

  // ---- Venue IDs (vendor-venues.ts -> event.ts, room.ts) ----
  grandBallroomVenueId?: number;
  resortVenueId?: number;
  lakesideVenueId?: number;

  // ---- Event IDs (event.ts -> many later sections) ----
  weddingEventId?: number;
  corpEventId?: number;
  birthdayEventId?: number;
  anniversaryEventId?: number;
  seminarEventId?: number;
  engagementEventId?: number;
  babyShowerEventId?: number;
  charityGalaEventId?: number;
  farewellEventId?: number;
  newYearEventId?: number;

  // ---- Vehicle IDs (event-vehicle.ts -> assigned-vehicle.ts) ----
  shuttleVehicleId?: number;
  coasterVehicleId?: number;
  engagementVanId?: number;
  galaSedanId?: number;
  partyBusId?: number;

  // ---- Event Room IDs (room.ts -> invitation.ts) ----
  suite101Id?: number;
  suite102Id?: number;
  room103Id?: number;
  villa1Id?: number;
  villa2Id?: number;
  lakesideA1Id?: number;
  lakesideA2Id?: number;
  lakesideB1Id?: number;
  resortP1Id?: number;
  resortP2Id?: number;

  // ---- Invitation IDs (invitation.ts -> assigned-vehicle.ts, gift-assignment.ts) ----
  hankWeddingInvId?: number;
  lunaWeddingInvId?: number;
  oliverCorpInvId?: number;
  lunaEngagementInvId?: number;
  oliverGalaInvId?: number;
  rajeshFarewellInvId?: number;
  leoNewYearInvId?: number;

  // ---- Budget Category IDs (budget-category.ts -> expense.ts) ----
  venueWeddingBudgetCatId?: number;
  caterWeddingBudgetCatId?: number;
  decorWeddingBudgetCatId?: number;
  giftWeddingBudgetCatId?: number;
  resortCorpBudgetCatId?: number;
  engVenueBudgetCatId?: number;
  engRingsBudgetCatId?: number;
  engCaterBudgetCatId?: number;
  engPhotoBudgetCatId?: number;
  babyVenueBudgetCatId?: number;
  babyDecorBudgetCatId?: number;
  babyGiftsBudgetCatId?: number;
  galaVenueBudgetCatId?: number;
  galaEntBudgetCatId?: number;
  galaFbBudgetCatId?: number;

  // ---- Catering IDs (catering.ts -> menu.ts, expense.ts) ----
  weddingCateringId?: number;
  corpCateringId?: number;
  bdayCateringId?: number;
  engagementCateringId?: number;
  babyShowerCateringId?: number;
  galaCateringId?: number;
  nyeCateringId?: number;

  // ---- Gift IDs (gift.ts -> gift-assignment.ts, expense.ts) ----
  tvGiftId?: number;
  espressoMachineGiftId?: number;
  goldCoinGiftId?: number;
  sofaSetGiftId?: number;
  maldivesVoucherGiftId?: number;
  designerSareeGiftId?: number;
  thangkaPaintingGiftId?: number;
  silverLaxmiIdolGiftId?: number;
  engravedAlbumGiftId?: number;
  agendaGiftId?: number;
  photoFrameGiftId?: number;
  perfumeGiftId?: number;
  babyBasketGiftId?: number;
  donorHamperGiftId?: number;
  farewellPlaqueGiftId?: number;
  photoAlbumGiftId?: number;

  // ---- Expense IDs (expense.ts -> payment.ts) ----
  venueWeddingExpenseId?: number;
  caterWeddingExpenseId?: number;
  decorWeddingExpenseId?: number;
  resortCorpExpenseId?: number;
  engVenueExpenseId?: number;
  engRingsExpenseId?: number;
  engCaterExpenseId?: number;
  engPhotoExpenseId?: number;
  babyCaterExpenseId?: number;
  babyDecorExpenseId?: number;
  galaVenueExpenseId?: number;
  galaEntExpenseId?: number;

  // ---- Vendor Package IDs (vendor-package.ts -> package-item.ts, event-package.ts) ----
  grandBallroomPackId?: number;
  resortSeminarPackId?: number;
  cateringPackId?: number;
  bloomsDecorPackId?: number;
  lakesideEngPackId?: number;
  djPackId?: number;
  makeupPackId?: number;
  avSetupPackId?: number;

  // ---- Event Vendor IDs (event-vendor.ts -> event-package.ts, event-vendor-contract.ts, room.ts) ----
  weddingVenueEvId?: number;
  weddingCaterEvId?: number;
  weddingDecorEvId?: number;
  weddingDjEvId?: number;
  weddingMakeupEvId?: number;
  weddingAvEvId?: number;
  corpVenueEvId?: number;
  engVenueEvId?: number;
  galaAvEvId?: number;
  galaVenueEvId?: number;
  nyeVenueEvId?: number;
  anniversaryVenueEvId?: number;

  // ---- Event Package IDs (event-package.ts -> event-package-item.ts) ----
  weddingVenueEvPackageId?: number;
  weddingDecorEvPackageId?: number;
  weddingDjEvPackageId?: number;
  weddingMakeupEvPackageId?: number;
  engVenueEvPackageId?: number;
  galaAvEvPackageId?: number;

  // ---- Community Room ID (community.ts) ----
  generalRoomId?: number;

  // ---- Quiz ID (quiz.ts -> leaderboard.ts) ----
  weddingQuizId?: number;

  // ---- Word Puzzle ID (word-puzzle.ts) ----
  weddingWordPuzzleId?: number;

  // ---- Picture Puzzle ID (picture-puzzle.ts) ----
  weddingPicturePuzzleId?: number;
}
