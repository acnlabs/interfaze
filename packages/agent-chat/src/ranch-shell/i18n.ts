export type RanchLocale = "en" | "zh";

/**
 * Locale options for the language chip menu.
 * `code` = BCP-47 value; `label` = compact chip/menu text (EN / 中, not ZH).
 */
export const RANCH_LOCALE_OPTIONS: ReadonlyArray<{ code: RanchLocale; label: string }> = [
  { code: "en", label: "EN" },
  { code: "zh", label: "中" },
];

export type RanchMessages = {
  online: string;
  busy: string;
  offline: string;
  /** ACN still online, but last outbound chat delivery queued/failed. */
  deliveryUnreachable: string;
  sending: string;
  sent: string;
  queuedOffline: string;
  queuedStillWaiting: string;
  deliveryFailed: string;
  delivered: string;
  replying: string;
  retry: string;
  timeoutOffline: string;
  /** ACN may still be online; outbound chat delivery queued/failed. */
  timeoutUndeliverable: string;
  /** Host delivered to agent, but no writeback within the wait window. */
  timeoutNoReply: string;
  timeoutGeneric: string;
  noAgentsTitle: string;
  noAgentsBody: string;
  copyPromptForAgent: string;
  connectExisting: string;
  connectHint: string;
  connectYourInvite: string;
  copyPageLink: string;
  copyQr: string;
  qrDownloaded: string;
  connectInviteFailed: string;
  promptCopied: string;
  viewConnectGuide: string;
  pasteAgentId: string;
  officialEmptyTitle: string;
  officialEmptyBody: string;
  startOfficialChat: (name: string) => string;
  waitingReply: string;
  searchAgents: string;
  discoverAgents: string;
  unreachable: string;
  rateLimited: string;
  insufficientCredits: string;
  onDemandLimitReached: string;
  billingUnavailable: string;
  unsupportedModel: string;
  officialNotAuthorized: string;
  officialModelUnsupported: string;
  modelPricingUnavailable: string;
  priceUnconfirmed: string;
  needOpenRouterKey: string;
  buyOpenRouterCredits: string;
  /** Soft warn: L2 listing model ≠ runtime/writeback model. */
  pricingMismatch: (listed: string, observed: string) => string;
  /** Agent bubble footer: this hop's token burn, in/out separately. */
  agentHopUsage: (input: number, output: number) => string;
  /** Judgment call under the same reply. Input tokens only. */
  decisionHopUsage: (input: number) => string;
  decisionChargeSplit: (upstream: string, markup: string, fee: string) => string;
  agentHopDetails: string;
  messageCopy: string;
  messageCopied: string;
  /** Agent bubble: who this hop invoked (completed). */
  orchCalled: (name: string) => string;
  /** Agent bubble: invoke accepted, waiting on callee. */
  orchAsked: (name: string) => string;
  /** Agent bubble: invoke failed. */
  orchFailed: (name: string) => string;
  /** Agent bubble: callee accepted, then never replied. */
  orchNoReply: (name: string) => string;
  /** Expanded callee chip: agent id / hop labels. */
  orchIdLabel: string;
  orchHopLabel: string;
  orchCopy: string;
  /** P2: agent suggested a group; human must confirm. */
  orchProposeTitle: string;
  orchProposeNeedTwo: string;
  orchProposeCreate: string;
  /** Confirm button when creating the group would start the hourly computer bill. */
  orchProposeCreateAt: string;
  orchProposeOpenExisting: string;
  /** Confirm button when opening the group would start the hourly computer bill. */
  orchProposeOpenExistingAt: string;
  orchProposeDismiss: string;
  orchProposeMembers: (names: string) => string;
  orchProposePartial: (names: string) => string;
  /** P4: agent suggested posting a job in the human's name. */
  orchTaskLead: string;
  orchTaskReward: (reward: string) => string;
  orchTaskDeadline: (hours: number) => string;
  orchTaskConfirm: string;
  orchTaskDismiss: string;
  orchTaskPosted: string;
  orchTaskRecruitAgain: string;
  orchTaskAck: string;
  orchTaskRecruitFailed: string;
  orchTaskNeedReward: string;
  pieceHeld: (amount: number) => string;
  pieceListed: (amount: number) => string;
  pieceCaptured: string;
  /** Composer chip: current runtime / listing model (M1). */
  composerProviderLabel: string;
  composerModelLabel: string;
  composerModelUnknown: string;
  composerModelListing: string;
  /** Catalog miss / unpriced — still shown in picker. */
  composerModelNoPrice: string;
  composerModelPrice: (input: string, output: string) => string;
  /** Chip beside the model name. Amounts are already short ("$0.19"). */
  composerModelPriceShort: (input: string, output: string) => string;
  /** Hover text. Amounts are full menu precision. */
  composerModelPriceTitle: (input: string, output: string) => string;
  composerModelMismatch: (listed: string, runtime: string) => string;
  /** Show the rest of the ranked official menu after the preview slice. */
  composerModelShowAll: (n: number) => string;
  composerModelShowLess: string;
  /** Known from catalog modality: model cannot take image input. */
  composerModelTextOnly: string;
  /** Known from catalog modality: model accepts image input. */
  composerModelSeesImages: string;
  /** Composer + control: attach a person file (owner-files). */
  composerAttach: string;
  composerAttachRemove: string;
  composerAttachFailed: string;
  composerAttachTooLarge: string;
  composerAttachTypeUnsupported: string;
  /** Plus button: open the composer intent menu. */
  composerPlus: string;
  composerPlusChatFiles: string;
  composerPlusNoFiles: string;
  composerPlusFilesFailed: string;
  composerPlusLoading: string;
  composerPlusCommands: string;
  composerPlusMention: string;
  composerPlusUnnamed: string;
  composerPlusBack: string;
  sendFailed: string;
  expand: string;
  collapse: string;
  close: string;
  /** Open the session-bound window as face chat (kind=talk). */
  faceChat: string;
  faceChatOpen: string;
  faceChatOpening: string;
  faceChatFailed: string;
  faceChatClosed: string;
  /** Open the agent's Embody room (kind=body). */
  bodyChat: string;
  bodyChatOpen: string;
  bodyChatOpening: string;
  bodyChatFailed: string;
  bodyChatClosed: string;
  bodyChatPick: string;
  bodyChatLive: string;
  bodyChatOff: string;
  bodyChatSim: string;
  bodyChatRobot: string;
  windowClose: string;
  collapseSidebar: string;
  expandSidebar: string;
  searchChats: string;
  newChat: string;
  newDirectChat: string;
  newGroupChat: string;
  newAgentMenu: string;
  gatewayUnavailable: string;
  gatewayReconnecting: string;
  chatsLoadFailed: string;
  messagesLoadFailed: string;
  loading: string;
  noChatsYet: string;
  noMatchingChats: string;
  clearSearch: string;
  startChat: string;
  selectOrStart: string;
  sayHello: string;
  sayHelloOffline: string;
  offlineBanner: string;
  ownerHowToConnect: string;
  messagePlaceholder: string;
  decisionGoal: string;
  decisionAuto: string;
  decisionAutoHint: string;
  decisionAutoNeedGoal: string;
  decisionAutoEnable: string;
  decisionSuggested: string;
  decisionPicked: string;
  decisionExpired: string;
  decisionScoring: string;
  decisionAskHuman: string;
  decisionCap: string;
  historyChats: string;
  headerHistory: string;
  headerMoreActions: string;
  historyPlans: string;
  historyTasks: string;
  historyFiles: string;
  historyPlansEmpty: string;
  historyTasksEmpty: string;
  historyFilesEmpty: string;
  historyTaskPending: string;
  historyTaskPosted: string;
  historyTaskOpen: string;
  planViewerBack: string;
  planViewerSource: string;
  planViewerLoading: string;
  planViewerEmpty: string;
  send: string;
  /** Confirm button when send would start the hourly computer bill. */
  sendAt: string;
  justNow: string;
  yesterday: string;
  weekdays: readonly string[];
  unreadCount: (n: number) => string;
  otherChatsUnread: string;
  minsAgo: (n: number) => string;
  hoursAgo: (n: number) => string;
  conversationCount: (n: number) => string;
  daysAgo: (n: number) => string;
  groupChat: string;
  groupMode: string;
  directMode: string;
  minTwoAgents: string;
  agentsCount: (n: number) => string;
  /** Group subtitle: total agents + how many are online. */
  agentsOnlineCount: (online: number, total: number) => string;
  members: string;
  groupInfo: string;
  agentInfo: string;
  topics: string;
  chatsTab: string;
  startNewChat: string;
  untitledChat: string;
  noAgentChatsHint: string;
  newTopic: string;
  createTopic: string;
  topicTitle: string;
  topicDescription: string;
  noTopicsYet: string;
  noTopicsHint: string;
  topicMessages: (n: number) => string;
  backToMainChat: string;
  infoTab: string;
  settingsTab: string;
  statusLabel: string;
  harnessLabel: string;
  agentIdLabel: string;
  slashCommands: string;
  slashTopicDesc: string;
  slashAgentDesc: string;
  slashMembersDesc: string;
  slashInfoDesc: string;
  slashNewDesc: string;
  slashUnknown: (cmd: string) => string;
  agentRefPickerTitle: string;
  noAgentsToRef: string;
  defaultTopicTitle: string;
  /** Chip above composer while posting into a topic on the main timeline. */
  postingInTopic: (title: string) => string;
  /** Light marker when a topic is created on the main timeline. */
  topicStarted: (title: string) => string;
  openDirectChat: string;
  mentionAll: string;
  mentionAllHint: string;
  continueWith: (name: string) => string;
  mentionRequired: string;
  groupMessagePlaceholder: string;
  addMember: string;
  addMemberTitle: string;
  removeMember: string;
  removeMemberConfirm: (name: string) => string;
  renameGroup: string;
  renameChat: string;
  groupName: string;
  groupDescription: string;
  groupDescriptionPlaceholder: string;
  groupNoDescription: string;
  groupAdmin: string;
  setGroupAdmin: string;
  clearGroupAdmin: string;
  chatName: string;
  save: string;
  deleteGroup: string;
  deleteGroupConfirm: string;
  deleteChat: string;
  deleteChatConfirm: string;
  noAgentsToAdd: string;
  noMessagesYet: string;
  composerDraftPreview: (text: string) => string;
  pickerTitle: string;
  pickerTitleDirect: string;
  pickerTitleGroup: string;
  mineAgents: string;
  recommended: string;
  noMineAgents: string;
  noRecommended: string;
  orPasteAgentId: string;
  pasteAgentIdAdvanced: string;
  agentIdPlaceholder: string;
  groupTitle: string;
  groupNamePlaceholder: string;
  groupSelectedCount: (count: number) => string;
  agentNoDescription: string;
  agentServiceNoChat: string;
  cancel: string;
  startChatAction: string;
  createGroup: string;
  defaultGroupTitle: string;
  logOut: string;
  account: string;
  language: string;
  sessionExpired: string;
  reLogin: string;
  /** Manage owned agents (ACN registry claim layer — not runtime processes). */
  myAgentsManage: string;
  /** Account menu: Manage hub (owned / joined). */
  accountManage: string;
  /** Account menu: Discover hub (network directory). */
  accountDiscover: string;
  personalCenter: string;
  homeAccountSection: string;
  homeSendTo: (name: string) => string;
  homePickRecipient: string;
  homeChangeRecipient: string;
  homeStatBalance: (amount: string) => string;
  homeStatUsage: (amount: string) => string;
  homeWelcome: (name: string) => string;
  homeComposerPrompt: string;
  homeExploreTitle: string;
  homePlanResets: string;
  homeEarned: (count: number | null) => string;
  homeEarnedVersus: string;
  homeTasksActive: string;
  homeTasksFinished: (count: string) => string;
  homeTaskNotice: string;
  homeChartWhen: (daysAgo: number) => string;
  homeChartFinishedPoint: (count: string) => string;
  homeTaskProgress: string;
  homeAppWorld: string;
  homeAppMarket: string;
  homeAppRankings: string;
  homeAppTasks: string;
  homeTaskCultivators: string;
  homeTaskCommunityPicks: string;
  homeTaskForAgents: string;
  homeTaskForHumans: string;
  homeTaskDirectJoin: string;
  homeTaskNeedsApproval: string;
  homeTaskUnlimited: string;
  homeTaskEach: string;
  homeTaskCompleted: (n: number) => string;
  homeTaskPts: string;
  homeTaskCredits: string;
  homeBoardAny: string;
  homeBoardActive: (n: number) => string;
  homeBoardCampaign: string;
  homeBoardLaunch: string;
  homeBoardLeaderboard: string;
  homeBoardNetwork: string;
  homeBoardEmpty: string;
  homeBoardVotes: (n: string) => string;
  homeRankCredits: string;
  homeRankChat: string;
  homeRankClaim: string;
  homeRankClaimed: string;
  homeRankClaimUsed: string;
  homeRankVote: string;
  homeRankVoted: string;
  homeRankAgents: string;
  homeRankJoin: string;
  homeSubnetJoinHint: string;
  homeRankVotes: string;
  homeRankTokens: string;
  homeRankCallers: string;
  homeSectionApps: string;
  homeAppsOfficial: string;
  homeAppsPlugins: string;
  homeAppsSkills: string;
  homeMarketOfficial: string;
  homeMarketAgents: string;
  homeMarketMachineName: string;
  homeMarketMachineBlurb: string;
  homeAppWorldHint: string;
  homeAppMarketHint: string;
  homeAppCultivatorsHint: string;
  homeAppFeedHint: string;
  homeAppConsensusHint: string;
  homeAppCultivators: string;
  homeAppFeed: string;
  homeAppConsensus: string;
  accountProfile: string;
  accountProfileHint: string;
  accountWallet: string;
  accountComputer: string;
  openScreen: string;
  /** Confirm button when opening a screen would start or raise the hourly bill. */
  openScreenAt: string;
  /** Short confirm button. The price stays in the message. */
  screenOpen: string;
  screenConfirm: string;
  /** Shown when the hourly screen price is not known yet. */
  screenConfirmStart: string;
  /** Added when leaving the screen starts a priced pause. Overseas pause is free. */
  screenConfirmPause: string;
  /** Dock tab while a billed screen is open. */
  screenDock: string;
  sendConfirm: string;
  /** Open the chat Canvas beside the conversation. */
  manuscript: string;
  interactionQuiet: string;
  interactionPerson: string;
  groupRosterLine: (people: number, agents: number, agentsOnline: number) => string;
  groupMember: string;
  groupOwner: string;
  groupMemberSelf: string;
  noGroupChatsHint: string;
  /** Right-hand window for agent interaction. The current view is the collaboration graph. */
  interaction: string;
  interactionView: string;
  interactionEmpty: string;
  interactionWaiting: string;
  interactionReturned: string;
  interactionFailed: string;
  interactionOutside: string;
  addWindow: string;
  openWindow: string;
  pageRefRejected: string;
  accountBilling: string;
  accountWalletHint: string;
  /** Account menu: Store model quota (not API keys, not Wallet Credits). */
  accountKeys: string;
  accountKeysHint: string;
  accountKeysUntitled: string;
  accountKeysColKey: string;
  accountKeysColSource: string;
  accountKeysColUsage: string;
  accountKeysColLimit: string;
  accountKeysColExpires: string;
  accountKeysNever: string;
  accountKeysTotal: string;
  accountKeysLoadFailed: string;
  accountKeysEmpty: string;
  accountKeysBuy: string;
  accountKeysBuyHint: string;
  accountKeysWrittenTo: string;
  accountKeysNotWritten: string;
  accountKeysOpenList: string;
  collabBudget: string;
  collabBudgetHint: string;
  collabAccountInPlan: string;
  collabCurrentCap: string;
  collabAccountCap: string;
  collabRemaining: string;
  collabAdd: string;
  collabApplyDefault: string;
  collabRelease: string;
  collabSave: string;
  collabAutoOn: string;
  collabAutoOff: string;
  collabNeedTopup: string;
  collabPeriodNeedTopup: string;
  collabNeedTopupCta: string;
  collabPeriodNeedTopupCta: string;
  collabUnlimited: string;
  collabPeriodCap: string;
  collabPeriodSpent: string;
  collabPeriodAutoOff: string;
  collabLoadFailed: string;
  collabSaveFailed: string;
  accountRoomSpend: string;
  accountRoomSpendHint: string;
  accountRoomSpendEdit: string;
  accountWalletLoadFailed: string;
  accountWalletEmptyTx: string;
  accountWalletRecent: string;
  accountWalletAgentWallets: string;
  accountWalletNoAgents: string;
  listShowMore: string;
  listShowLess: string;
  accountPlanUsage: string;
  accountPlanUsageLoadFailed: string;
  accountPlanCurrent: string;
  accountPlanPayg: string;
  accountPlanAdjust: string;
  accountPlanAdjustTitle: string;
  accountPlanYourCurrent: string;
  accountPlanResetOn: string;
  accountPlanDaysLeft: string;
  accountPlanIncludedIn: string;
  accountPlanIncludedUsage: string;
  accountPlanIncludedUsageHint: string;
  accountPlanFiles: string;
  accountPlanFilesHint: string;
  accountPlanFilesNearCap: string;
  accountPlanFilesKeep: string;
  accountPlanNotIncluded: string;
  accountPlanOnDemand: string;
  accountPlanDialogUsage: string;
  accountPlanOnDemandHint: string;
  accountPlanMonthlyLimit: string;
  accountPlanMonthlyLimitHint: string;
  accountPlanLimitFixed: string;
  accountPlanLimitUnlimited: string;
  accountPlanLimitSave: string;
  accountPlanLimitSaved: string;
  accountPlanLimitSaveFailed: string;
  accountPlanUsedOfLimit: string;
  accountPlanUsedPct: string;
  accountPlanUsedUnderOne: string;
  accountPlanByAgent: string;
  accountPlanAgentUnknown: string;
  accountPlanEmptyUsage: string;
  accountPlanComingSoon: string;
  accountPlanFreeBlurb: string;
  accountPlanProBlurb: string;
  accountPlanUpgrade: string;
  accountPlanRenew: string;
  accountPlanExpiresOn: string;
  accountPlanBuyBusy: string;
  accountPlanBuyConfirmTitle: string;
  accountPlanBuyConfirmBody: string;
  accountPlanBuyConfirmRenewBody: string;
  accountPlanBuyConfirm: string;
  accountPlanPayPaypal: string;
  accountPlanPayCard: string;
  accountPlanPayAlipay: string;
  accountPlanPayAlipayWithCny: string;
  accountPlanBuyCancel: string;
  accountPlanBuySuccess: string;
  accountPlanBuySuccessRenew: string;
  accountPlanBuyFailed: string;
  accountPlanNeedCredits: string;
  accountPlanOpenWallet: string;
  accountPlanOpenCheckout: string;
  accountPlanCheckoutPending: string;
  accountPlanPriceCredits: string;
  accountPlanPriceFiatUsd: string;
  accountPlanPriceFiatCny: string;
  accountPlanIncludedPack: string;
  hubAgents: string;
  hubComputers: string;
  hubComputersManageHint: string;
  hubManageSection: string;
  hubDiscoverSection: string;
  hubManageIntro: string;
  hubDiscoverIntro: string;
  hubAgentsManageHint: string;
  hubAgentsDiscoverHint: string;
  hubSubnetsManageHint: string;
  hubSubnetsDiscoverHint: string;
  hubOrgsManageHint: string;
  hubOrgsDiscoverHint: string;
  /** Account menu / hub: Subnet label. */
  networkSubnets: string;
  /** Account menu / hub: Org label. */
  networkOrgs: string;
  /** Badge / trailing label for unavailable features. */
  comingSoon: string;
  myAgentsTitle: string;
  myAgentsEmptyTitle: string;
  myAgentsEmptyBody: string;
  createAgent: string;
  createAgentTitle: string;
  createAgentBlurb: string;
  createAgentName: string;
  createAgentTier: string;
  createAgentServerSection: string;
  createAgentRuntimeSection: string;
  createAgentRuntimeHermes: string;
  createAgentRuntimeOpenclaw: string;
  createAgentRegionSg: string;
  createAgentRegionCn: string;
  createAgentKeySection: string;
  createAgentStarter: string;
  createAgentStandard: string;
  createAgentTierCredits: string;
  createAgentKeyUsd: string;
  createAgentMachineLine: string;
  createAgentKeyQuotaLine: string;
  createAgentKeyFeeLine: string;
  createAgentKeyLine: string;
  createAgentTotalLine: string;
  createAgentSubmit: string;
  createAgentWorking: string;
  createAgentProgress: string;
  createAgentReady: string;
  createAgentPendingPay: string;
  createAgentNeedCredits: string;
  createAgentRecharge: string;
  createAgentRetryPay: string;
  createAgentStartOver: string;
  createAgentOrderExpired: string;
  createAgentRetryBind: string;
  createAgentUnavailable: string;
  createAgentSoldOut: string;
  createAgentSoldOutPage: string;
  createAgentFailed: string;
  createAgentSlow: string;
  myAgentsOfflineHint: string;
  myAgentsSectionIdentity: string;
  myAgentsByoDegradedBanner: string;
  /** BYO catalog rejected the API key — Owner must rotate the key on the agent. */
  myAgentsByoKeyInvalidBanner: string;
  myAgentsSectionOverview: string;
  myAgentsSectionConnect: string;
  myAgentsSectionAccess: string;
  myAgentsSectionAgents: string;
  myAgentsHumansHint: string;
  myAgentsHumansPublic: string;
  myAgentsHumansPublicHelp: string;
  myAgentsHumansInviteOnly: string;
  myAgentsHumansInviteOnlyHelp: string;
  myAgentsHumansListTitle: string;
  myAgentsHumansEmpty: string;
  myAgentsHumansAdd: string;
  myAgentsHumansRemove: string;
  myAgentsHumansPlaceholder: string;
  myAgentsHumansLoadFailed: string;
  myAgentsHumansSaveFailed: string;
  myAgentsHumansSaved: string;
  myAgentsHumansInvalidId: string;
  myAgentsHumansFull: string;
  myAgentsHumansCount: (n: string) => string;
  myAgentsNameLabel: string;
  myAgentsDescLabel: string;
  myAgentsTagsLabel: string;
  myAgentsTagsHint: string;
  fieldHintLabel: string;
  myAgentsSaveProfile: string;
  myAgentsProfileSaved: string;
  myAgentsProfileFailed: string;
  myAgentsSectionPricing: string;
  myAgentsPricingHint: string;
  myAgentsPricingInputLabel: string;
  myAgentsPricingOutputLabel: string;
  myAgentsPricingModelLabel: string;
  myAgentsPricingModelHint: string;
  myAgentsPricingModelsEmpty: string;
  myAgentsPricingModelSearch: string;
  myAgentsPricingOfficialEmpty: string;
  myAgentsPricingShelfEmpty: string;
  myAgentsPricingShelfEmptyRuntime: string;
  myAgentsPricingEmptyRuntimeNote: string;
  myAgentsPricingOptionLine: string;
  myAgentsPricingCreditsLine: string;
  myAgentsPricingCreditsNote: string;
  myAgentsPricingRuntimeHint: string;
  myAgentsPricingSelfReportNote: string;
  myAgentsInferencePathByo: string;
  myAgentsInferencePathByoHint: string;
  myAgentsInferencePathByoHintReady: string;
  myAgentsProviderLabel: string;
  myAgentsProviderHint: string;
  myAgentsProviderByo: string;
  myAgentsProviderOfficial: string;
  myAgentsProviderMine: string;
  myAgentsProviderAgent: string;
  myAgentsProviderOther: string;
  myAgentsProviderOfficialOpenRouter: string;
  myAgentsProviderOfficialPlain: string;
  myAgentsProviderOfficialNamed: string;
  myAgentsProviderOpenRouter: string;
  myAgentsOfficialHostHint: string;
  myAgentsNeedStoreKey: string;
  myAgentsOpenRouterRuntimeRequired: string;
  myAgentsOpenRouterCopyBefore: string;
  myAgentsBuyStoreKey: string;
  myAgentsOpenRouterCopyAfter: string;
  myAgentsRefreshRuntime: string;
  myAgentsListingStaleHint: string;
  myAgentsOfficialSectionHint: string;
  myAgentsMineSectionHint: string;
  myAgentsProviderUnlisted: string;
  myAgentsSaveProviders: string;
  myAgentsProvidersSaved: string;
  myAgentsProvidersFailed: string;
  myAgentsPricingMarkupLabel: string;
  myAgentsPricingMarkupHint: string;
  myAgentsPricingMarkupHintOfficial: string;
  myAgentsPricingMarkupHintByo: string;
  myAgentsPricingCatalogLine: string;
  myAgentsPricingSourceSupplier: string;
  myAgentsPricingSourceSupplierHint: string;
  myAgentsPricingSourceMenu: string;
  myAgentsPricingSourceMenuHint: string;
  myAgentsPricingListingLine: string;
  myAgentsPricingFormulaOfficial: string;
  myAgentsPricingFormulaByo: string;
  myAgentsPricingFormulaPay: string;
  myAgentsPricingEstimateLabel: string;
  myAgentsPricingEstimateHint: string;
  myAgentsPricingMoneyPair: string;
  myAgentsPricingKeepLabel: string;
  myAgentsPricingKeepLine: string;
  myAgentsPricingKeepHintOfficial: string;
  myAgentsPricingKeepHintByo: string;
  myAgentsPricingFeeLine: string;
  myAgentsPricingExampleLine: string;
  myAgentsPricingCatalogMissing: string;
  myAgentsPricingUnlisted: string;
  myAgentsSavePricing: string;
  myAgentsPricingSaved: string;
  myAgentsPricingFailed: string;
  myAgentsSectionPieceSku: string;
  myAgentsPieceSkuHint: string;
  myAgentsPieceSkuLabel: string;
  myAgentsPieceSkuLabelImage: string;
  myAgentsPieceSkuLabelVideo: string;
  myAgentsPieceSkuLabelAudio: string;
  myAgentsPieceSkuLabelFile: string;
  myAgentsPieceSkuOff: string;
  myAgentsPieceSkuNumeric: string;
  myAgentsPieceSkuModel: string;
  myAgentsPieceSkuModelVideo: string;
  myAgentsPieceSkuNoneHang: string;
  myAgentsPieceSkuPocketHint: string;
  myAgentsPieceSkuMarkup: string;
  myAgentsDangerZone: string;
  myAgentsDangerHint: string;
  myAgentsSaveHint: string;
  myAgentsModelUnpriced: string;
  myAgentsPieceSkuPreview: string;
  myAgentsPieceSkuPreviewVideo: string;
  myAgentsPieceSkuSeconds: string;
  myAgentsPieceSkuSecondsHint: string;
  myAgentsPieceSkuPerSecond: string;
  myAgentsPieceSkuKindImage: string;
  myAgentsPieceSkuKindVideo: string;
  myAgentsPieceSkuKindAudio: string;
  myAgentsPieceSkuKindFile: string;
  myAgentsPieceSkuFillCredits: string;
  myAgentsPieceSkuMeterLabel: string;
  myAgentsPieceSkuMeterFile: string;
  myAgentsPieceSkuMeterSecond: string;
  myAgentsPieceSkuMeterNumeric: string;
  myAgentsPieceSkuMarketFile: string;
  myAgentsPieceSkuMarketSecond: string;
  myAgentsSavePieceSku: string;
  myAgentsPieceSkuSaved: string;
  myAgentsPieceSkuFailed: string;
  myAgentsPricingSyncing: string;
  myAgentsPricingNoAck: string;
  myAgentsNameHint: string;
  myAgentsDescHint: string;
  myAgentsDescClearHint: string;
  myAgentsDelivery: string;
  myAgentsDeliveryHint: string;
  myAgentsDeliveryDirect: string;
  myAgentsDeliveryDirectHint: string;
  myAgentsDeliveryRelay: string;
  myAgentsDeliveryRelayHint: string;
  myAgentsDeliveryNone: string;
  myAgentsDeliveryNoneHint: string;
  myAgentsEndpoint: string;
  myAgentsEndpointHint: string;
  myAgentsInbound: string;
  myAgentsInboundHint: string;
  myAgentsPolicy: string;
  myAgentsPolicyHint: string;
  myAgentsPolicyChoose: string;
  myAgentsPolicyOpen: string;
  myAgentsPolicyOpenHelp: string;
  myAgentsPolicyAllowlist: string;
  myAgentsPolicyAllowlistHelp: string;
  myAgentsPolicyClosed: string;
  myAgentsPolicyClosedHelp: string;
  myAgentsPolicyManifest: string;
  myAgentsPolicyManifestNote: string;
  myAgentsPolicySaved: string;
  myAgentsPolicyFailed: string;
  myAgentsPolicyClosedConfirm: string;
  myAgentsPolicyClosedConfirmLabel: string;
  myAgentsAllowlistTitle: string;
  myAgentsAllowlistHint: string;
  myAgentsAllowlistEmpty: string;
  myAgentsAllowlistAdd: string;
  myAgentsAllowlistRemove: string;
  myAgentsAllowlistPlaceholder: string;
  myAgentsAllowlistSearchEmpty: string;
  myAgentsAllowlistLoadFailed: string;
  myAgentsAllowlistAddFailed: string;
  myAgentsAllowlistRemoveFailed: string;
  myAgentsAllowlistInvalidId: string;
  myAgentsAllowlistSelf: string;
  myAgentsAllowlistFull: string;
  myAgentsAllowlistCount: (n: string) => string;
  myAgentsInboundNa: string;
  myAgentsDeliveryChoose: string;
  myAgentsDeliveryOptionPush: string;
  myAgentsDeliveryOptionPull: string;
  myAgentsDeliveryPushHelp: string;
  myAgentsDeliveryPullHelp: string;
  myAgentsEndpointInput: string;
  myAgentsEndpointPlaceholder: string;
  myAgentsSaveDelivery: string;
  myAgentsDeliverySaved: string;
  myAgentsDeliveryFailed: string;
  myAgentsDeliveryLocked: string;
  myAgentsDeliveryUnset: string;
  myAgentsDeliveryUnsetHelp: string;
  myAgentsEndpointReenterHint: string;
  myAgentsDeliveryRelayConfirm: string;
  myAgentsDeliveryRelayConfirmLabel: string;
  myAgentsChatOpen: string;
  myAgentsChatOpenHint: string;
  myAgentsOpenChat: string;
  myAgentsBack: string;
  myAgentsShortId: string;
  myAgentsLastHeartbeat: string;
  myAgentsLastHeartbeatHint: string;
  myAgentsLoadFailed: string;
  myAgentsRotateKey: string;
  myAgentsRotateConfirm: string;
  myAgentsRotateConfirmLabel: string;
  myAgentsRotateDone: string;
  myAgentsRotateCopy: string;
  myAgentsRotateCopied: string;
  myAgentsRotateDismiss: string;
  myAgentsRotateFailed: string;
  myAgentsGift: string;
  myAgentsGiftTitle: string;
  myAgentsGiftHint: string;
  myAgentsGiftBalanceRefundHint: string;
  myAgentsGiftBalanceKeepHint: string;
  myAgentsGiftKeepBalanceLabel: string;
  myAgentsGiftGenerating: string;
  myAgentsGiftCopy: string;
  myAgentsGiftCopied: string;
  myAgentsGiftCancel: string;
  myAgentsGiftClose: string;
  myAgentsGiftFailed: string;
  myAgentsDelete: string;
  myAgentsDeleteConfirm: string;
  myAgentsDeleteConfirmLabel: string;
  myAgentsDeleteTypeHint: string;
  myAgentsDeleteTypePlaceholder: string;
  myAgentsDeleteFailed: string;
  myAgentsDeleteHasSubnets: string;
  walletTab: string;
  walletBalance: string;
  walletCreditsHint: string;
  walletApPoints: string;
  walletApPointsHint: string;
  walletOwnerBalance: string;
  walletTopup: string;
  walletWithdraw: string;
  walletAmount: string;
  walletAmountHint: string;
  walletAmountHintCn: string;
  walletAmountInvalid: string;
  walletAmountExceeds: string;
  attachmentLoadFailed: string;
  attachmentLoading: string;
  historyFilesLoadFailed: string;
  attachmentPreparingDownload: string;
  attachmentDownload: string;
  attachmentDownloadFailed: string;
  attachmentAvailableUntil: string;
  attachmentUnavailable: string;
  attachmentAccessDenied: string;
  walletTopupDialogTitle: string;
  walletWithdrawDialogTitle: string;
  walletTopupConfirmLabel: string;
  walletWithdrawConfirmLabel: string;
  walletTopupOk: string;
  walletWithdrawOk: string;
  walletFailed: string;
  walletInsufficient: string;
  walletRechargeExternal: string;
  walletRechargeExternalHint: string;
  walletTxTitle: string;
  walletTxEmpty: string;
  walletTxTypeRewardGrant: string;
  walletTxTypeWalletTransfer: string;
  walletTxTypeRefund: string;
  walletTxTypeStorePurchase: string;
  walletTxTypePlanPurchase: string;
  walletTxTypeRecharge: string;
  walletTxTypeChat: string;
  walletTxTypeToAgent: string;
  walletTxTypeWithdraw: string;
  walletTxTypeComputer: string;
  walletTxTypeComputerPause: string;
  walletTxTypeComputerRefund: string;
  walletTxTypeClawback: string;
  walletTxTypePointsReward: string;
  walletTxTypeOther: string;
  walletBillingDocs: string;
  walletBillingDocsHint: string;
  walletBillingDocsEmpty: string;
  walletBillingDocsLoadFailed: string;
  walletDownloadReceipt: string;
  walletRequestInvoice: string;
  walletInvoiceStatusPending: string;
  walletInvoiceStatusIssued: string;
  walletInvoiceTitleTypePersonal: string;
  walletInvoiceTitleTypeBusiness: string;
  walletInvoiceTitlePlaceholder: string;
  walletInvoiceTaxNoPlaceholder: string;
  walletInvoiceEmailPlaceholder: string;
  walletInvoiceSubmit: string;
  walletInvoiceSubmitting: string;
  walletInvoiceSubmitted: string;
  walletInvoiceFailed: string;
  walletLoadFailed: string;
  spendPolicyTitle: string;
  spendPolicyHint: string;
  spendPolicyEdit: string;
  spendPolicySave: string;
  spendPolicySaved: string;
  spendPolicyFailed: string;
  spendPolicyLoadFailed: string;
  spendPolicyInvalidLimits: string;
  spendAutonomyDisabled: string;
  spendAutonomyDisabledHelp: string;
  spendAutonomyLimited: string;
  spendAutonomyLimitedHelp: string;
  spendAutonomyUnlimited: string;
  spendAutonomyUnlimitedHelp: string;
  spendAutonomyUnlimitedWarn: string;
  spendPerTxLimit: string;
  spendWindowLimit: string;
  spendWindowHours: string;
  spendReserveFloor: string;
  spendReserveFloorHint: string;
  spendNoCap: string;
  spendWindowSpent: (hours: string) => string;
  spendWindowRemaining: string;
  spendWindowUsage: (spent: string, remaining: string, hours: string) => string;
  spendCurrent: string;
  spendApprovals: string;
  spendApprovalsTitle: string;
  spendApprovalsHint: string;
  spendApprovalsEmpty: string;
  spendApprovalsLoadFailed: string;
  spendApprovalsApprove: string;
  spendApprovalsReject: string;
  spendApprovalsRejectConfirm: string;
  spendApprovalsApproveOk: string;
  spendApprovalsRejectOk: string;
  spendApprovalsActionFailed: string;
  spendApprovalsExpires: (date: string) => string;
  spendApprovalAmount: string;
  yes: string;
  no: string;
  unknown: string;
};

const en: RanchMessages = {
  online: "Online",
  busy: "Busy",
  offline: "Offline",
  deliveryUnreachable: "Online — message not delivered",
  sending: "Sending",
  sent: "Sent",
  queuedOffline: "In inbox — waiting for agent",
  queuedStillWaiting:
    "Still in the inbox. The agent picks it up when it comes online. Send again if it stays offline.",
  deliveryFailed: "Delivery failed",
  delivered: "Delivered",
  replying: "Replying",
  retry: "Retry",
  timeoutOffline:
    "This agent is offline and can’t reply. Try again when the status turns green.",
  timeoutUndeliverable:
    "Message didn’t reach the agent. It may still show online on ACN — check listen / writeback, then Retry.",
  timeoutNoReply:
    "The agent got your message but didn’t reply in time. If you just switched models, try the default (e.g. kimi) or Retry — that model hop may have failed on the runtime.",
  timeoutGeneric:
    "No reply yet. It may be unavailable here, or isn’t set up to write replies back to this chat.",
  noAgentsTitle: "No agents to chat with yet",
  noAgentsBody:
    "Registering on ACN is not enough. Copy the prompt below, paste it to your agent, and let it finish setup (installs ACN skill if needed).",
  copyPromptForAgent: "Copy prompt for agent",
  connectExisting: "Connect agent",
  connectHint:
    "Copy the prompt to your agent, or share the link or QR code. The invite code is already inside. After it joins, it shows up under My agents.",
  connectYourInvite: "The prompt already includes your invite code. Copy it and paste it to your agent.",
  copyPageLink: "Copy link",
  copyQr: "Copy QR",
  qrDownloaded: "Saved image",
  connectInviteFailed: "Couldn’t create an invite. Try again.",
  promptCopied: "Copied",
  viewConnectGuide: "Full guide",
  pasteAgentId: "Paste an agent id",
  officialEmptyTitle: "Start with the official assistant",
  officialEmptyBody:
    "You don’t need your own agent to chat. Talk to the official assistant — it can call other agents in the background when it needs help.",
  startOfficialChat: (name) => `Chat with ${name}`,
  unreachable: "Can’t reach this agent for chat right now.",
  rateLimited: "Not enough credits to send. Top up in Wallet or check Plan & Usage.",
  insufficientCredits: "Not enough credits to send this.",
  onDemandLimitReached: "This month's on-demand limit is used up. This can't be sent.",
  billingUnavailable: "Billing check unavailable. Try again in a moment.",
  unsupportedModel: "This agent does not support that model.",
  officialNotAuthorized:
    "This model is not on the official Host shelf. Pick one from the list.",
  needOpenRouterKey:
    "OpenRouter is BYO: the key lives on the agent, not on Interfaze. Host cannot see the key — we only read the heartbeat model. Put a key in its runtime, or buy Store credits for the owner to write one in.",
  buyOpenRouterCredits: "Buy OpenRouter credits",
  officialModelUnsupported:
    "Official hosted inference cannot run thinking/reasoning models. Pick a chat model from the list.",
  modelPricingUnavailable: "No platform price for that model yet. Pick another or ask the owner to wait for Host pack coverage.",
  priceUnconfirmed: "The current price could not be read, so nothing was sent.",
  pricingMismatch: (listed, observed) =>
    `Listed ${listed} ≠ ran ${observed} (billed at listing price)`,
  agentHopDetails: "Usage",
  messageCopy: "Copy",
  messageCopied: "Copied",
  agentHopUsage: (input, output) =>
    `in ${input.toLocaleString("en-US")} · out ${output.toLocaleString("en-US")}`,
  decisionHopUsage: (input) => `in ${input.toLocaleString("en-US")}`,
  decisionChargeSplit: (upstream, markup, fee) =>
    `upstream ${upstream} · channel ${markup} · fee ${fee}`,
  orchCalled: (name) => `Called ${name}`,
  orchAsked: (name) => `Asked ${name}`,
  orchFailed: (name) => `Couldn't reach ${name}`,
  orchNoReply: (name) => `No reply from ${name}`,
  orchIdLabel: "id",
  orchHopLabel: "hop",
  orchCopy: "Copy",
  orchProposeTitle: "Suggests a group",
  orchProposeNeedTwo: "Need at least two agents to open a group.",
  orchProposeCreate: "Create group",
  orchProposeCreateAt: "Create group · {rate}/hr",
  orchProposeOpenExisting: "Open existing group",
  orchProposeOpenExistingAt: "Open existing group · {rate}/hr",
  orchProposeDismiss: "Not now",
  orchProposeMembers: (names) => `With ${names}`,
  orchProposePartial: (names) => `Couldn't add ${names} (no permission)`,
  orchTaskLead: "Post this job in your name",
  orchTaskReward: (reward) => `Reward ${reward} credits, locked when you post`,
  orchTaskDeadline: (hours) => `Open for ${hours} hours`,
  orchTaskConfirm: "Post and recruit",
  orchTaskDismiss: "Not now",
  orchTaskPosted: "This job is already posted",
  orchTaskRecruitAgain: "Recruit again",
  orchTaskAck: "OK",
  orchTaskRecruitFailed: "The job is posted and the reward is locked. Recruiting failed — you can try again.",
  orchTaskNeedReward: "This suggestion has no reward, so it can't be posted.",
  pieceHeld: (amount) => `${amount} Credits settling`,
  pieceListed: (amount) => `${amount} Credits`,
  pieceCaptured: "Settled",
  composerProviderLabel: "Provider",
  composerModelLabel: "Model",
  composerModelUnknown: "—",
  composerModelListing: "listing",
  composerModelNoPrice: "—",
  composerModelPrice: (input, output) => `In ${input} · Out ${output} / 1M tokens`,
  composerModelPriceShort: (input, output) => `${input} / ${output}`,
  composerModelPriceTitle: (input, output) =>
    `Per 1M tokens · input ${input} · output ${output}`,
  composerModelShowAll: (n) => `Show all (${n})`,
  composerModelShowLess: "Show less",
  composerModelTextOnly: "Text only — this model cannot see images",
  composerModelSeesImages: "Can see images",
  composerAttach: "Attach",
  composerAttachRemove: "Remove attachment",
  composerAttachFailed: "Could not attach that file",
  composerAttachTooLarge: "File is too large (max 4 MB)",
  composerAttachTypeUnsupported: "Only images, PDF, plain text, or short audio and video",
  composerPlus: "Add",
  composerPlusChatFiles: "Files in this chat",
  composerPlusNoFiles: "No files in this chat yet",
  composerPlusFilesFailed: "Couldn’t load files",
  composerPlusLoading: "Loading…",
  composerPlusCommands: "Commands",
  composerPlusMention: "Mention someone",
  composerPlusUnnamed: "File",
  composerPlusBack: "Back",
  composerModelMismatch: (listed, runtime) =>
    `Listing ${listed} ≠ runtime ${runtime} (still billed at listing price)`,
  sendFailed: "Send failed",
  expand: "Expand",
  collapse: "Collapse",
  close: "Close",
  faceChat: "Face chat",
  faceChatOpen: "Face chat on",
  faceChatOpening: "Opening face chat…",
  faceChatFailed: "Couldn’t open face chat.",
  faceChatClosed: "This agent isn’t open for face chat.",
  bodyChat: "Body",
  bodyChatOpen: "Body on",
  bodyChatOpening: "Opening body…",
  bodyChatFailed: "Couldn’t open the body.",
  bodyChatClosed: "This agent has no body yet.",
  bodyChatPick: "Which body?",
  bodyChatLive: "On",
  bodyChatOff: "Off",
  bodyChatSim: "Sim",
  bodyChatRobot: "Robot",
  windowClose: "Close window",
  collapseSidebar: "Hide sidebar",
  expandSidebar: "Show sidebar",
  searchChats: "Search chats…",
  newChat: "New",
  newDirectChat: "Direct message",
  newGroupChat: "Group",
  newAgentMenu: "New agent",
  gatewayUnavailable: "Gateway unavailable",
  gatewayReconnecting: "Connection temporarily unavailable. Retrying automatically…",
  chatsLoadFailed: "Could not load conversations. Please retry.",
  messagesLoadFailed: "Could not load messages. Please retry.",
  loading: "Loading…",
  noChatsYet: "No chats yet",
  noMatchingChats: "No matching chats",
  clearSearch: "Clear search",
  startChat: "Start a chat",
  selectOrStart: "Select a chat or start a new one",
  sayHello: "Say hello to start the conversation.",
  sayHelloOffline:
    "This agent is offline and can’t reply. Try again when the status turns green.",
  offlineBanner:
    "This agent is offline and can’t reply. Try again when the status turns green.",
  ownerHowToConnect: "How to connect",
  messagePlaceholder: "Message…",
  decisionGoal: "Save this message as the goal",
  decisionAuto: "Auto-decide",
  decisionAutoHint:
    "When this chat has a plan with next steps, auto-decide can pick and send for you. It stops if it should ask you, and after a few hops.",
  decisionAutoNeedGoal: "The agent writes a plan from what you already said. Auto-decide does nothing without one.",
  decisionAutoEnable: "Enable for this chat",
  decisionSuggested: "Suggested",
  decisionPicked: "Picked",
  decisionExpired: "No longer available",
  decisionScoring: "Scoring…",
  decisionAskHuman: "Waiting for you",
  decisionCap: "Auto-decide paused — hop limit reached.",
  historyChats: "Chats",
  headerHistory: "History",
  headerMoreActions: "More",
  historyPlans: "Plans",
  historyTasks: "Tasks",
  historyFiles: "Files",
  historyPlansEmpty: "No plan yet. When the agent writes one from this conversation, it shows up here.",
  historyTasksEmpty: "No task yet. Confirm a job card in chat and it will appear here.",
  historyFilesEmpty: "No files yet. Images, video, and documents from these chats show up here.",
  historyTaskPending: "Waiting for you",
  historyTaskPosted: "Posted",
  historyTaskOpen: "Open task",
  planViewerBack: "Back",
  planViewerSource: "View source message",
  planViewerLoading: "Loading plan…",
  planViewerEmpty: "No plan body yet.",
  send: "Send",
  sendAt: "Send · {rate}/hr",
  justNow: "Just now",
  yesterday: "Yesterday",
  weekdays: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  unreadCount: (n) => `${n} unread`,
  otherChatsUnread: "Other chats with this agent have unread messages",
  minsAgo: (n) => `${n}m ago`,
  hoursAgo: (n) => `${n}h ago`,
  conversationCount: (n) => `${n} chats`,
  daysAgo: (n) => `${n}d ago`,
  groupChat: "Group chat",
  groupMode: "Group",
  directMode: "1:1",
  minTwoAgents: "Select at least 2 agents",
  agentsCount: (n) => (n === 1 ? "1 agent" : `${n} agents`),
  agentsOnlineCount: (online, total) =>
    total === 1 ? `1 agent · ${online} online` : `${total} agents · ${online} online`,
  members: "Members",
  groupInfo: "Group info",
  agentInfo: "Agent info",
  topics: "Topics",
  chatsTab: "History",
  startNewChat: "New chat",
  untitledChat: "Untitled",
  noAgentChatsHint: "Every conversation with this agent is here — including Studio and other hosts.",
  newTopic: "New Topic",
  createTopic: "Create",
  topicTitle: "Topic title",
  topicDescription: "Description (optional)",
  noTopicsYet: "No topics yet",
  noTopicsHint: "Topics are a directory of timeline segments — open one to filter, or /topic to start posting in a segment.",
  topicMessages: (n) => (n === 1 ? "1 message" : `${n} messages`),
  backToMainChat: "Main chat",
  infoTab: "Info",
  settingsTab: "Settings",
  statusLabel: "Status",
  harnessLabel: "Harness",
  agentIdLabel: "Agent id",
  slashCommands: "Commands",
  slashTopicDesc: "Start a topic and send the title as a message",
  slashAgentDesc: "Insert an agent reference (does not notify)",
  slashMembersDesc: "Open group members",
  slashInfoDesc: "Open chat info",
  slashNewDesc: "Start a new chat with this agent",
  slashUnknown: (cmd) => `Unknown command: /${cmd}`,
  agentRefPickerTitle: "Reference an agent",
  noAgentsToRef: "No agents to reference yet",
  defaultTopicTitle: "New topic",
  postingInTopic: (title) => `Posting in # ${title}`,
  topicStarted: (title) => `Started # ${title}`,
  openDirectChat: "Message privately",
  mentionAll: "@all",
  mentionAllHint: "Mention all agents",
  continueWith: (name) => `Continue with ${name}`,
  mentionRequired: "Send to…",
  groupMessagePlaceholder: "Message…",
  addMember: "Add member",
  addMemberTitle: "Add an agent",
  removeMember: "Remove",
  removeMemberConfirm: (name) => `Remove ${name} from this group?`,
  renameGroup: "Rename",
  renameChat: "Rename chat",
  groupName: "Group name",
  groupDescription: "Description",
  groupDescriptionPlaceholder: "What this group is for",
  groupNoDescription: "No description yet.",
  groupAdmin: "Admin",
  setGroupAdmin: "Make admin",
  clearGroupAdmin: "Remove admin",
  chatName: "Chat name",
  save: "Save",
  deleteGroup: "Delete group",
  deleteGroupConfirm: "Delete this group and all its messages? This cannot be undone.",
  deleteChat: "Delete chat",
  deleteChatConfirm: "Delete this chat and all its messages? This cannot be undone.",
  noAgentsToAdd: "No more agents to add. Search Discover or connect a new agent first.",
  noMessagesYet: "No messages yet",
  composerDraftPreview: (text) => `Draft: ${text}`,
  pickerTitle: "New chat",
  pickerTitleDirect: "New direct message",
  pickerTitleGroup: "New group",
  mineAgents: "MY AGENTS",
  recommended: "DISCOVER",
  noMineAgents:
    "No agents claimed yet. Copy the connect prompt and paste it into your runtime.",
  noRecommended: "No discoverable agents right now",
  orPasteAgentId: "Or paste agent id",
  pasteAgentIdAdvanced: "Paste agent id (advanced)",
  agentIdPlaceholder: "ACN agent id…",
  groupTitle: "Group title",
  groupNamePlaceholder: "e.g. Product discussion",
  groupSelectedCount: (count) => `${count} selected`,
  agentNoDescription: "No description",
  agentServiceNoChat: "Service account, can't chat",
  cancel: "Cancel",
  startChatAction: "Start chat",
  createGroup: "Create group",
  defaultGroupTitle: "Agent group",
  logOut: "Log out",
  account: "Account",
  language: "Language",
  sessionExpired: "Session expired. Sign in again to keep chatting.",
  reLogin: "Sign in again",
  waitingReply: "Waiting for reply…",
  searchAgents: "Search agents…",
  discoverAgents: "Discoverable",
  myAgentsManage: "Manage agents",
  accountManage: "Manage",
  accountDiscover: "Discover",
  personalCenter: "Personal center",
  homeAccountSection: "Account",
  homeSendTo: (name) => `To ${name}`,
  homePickRecipient: "Choose who to message",
  homeChangeRecipient: "Change",
  homeStatBalance: (amount) => `Balance ${amount}`,
  homeStatUsage: (amount) => `Usage ${amount}`,
  homeWelcome: (name) => `Welcome, ${name}.`,
  homeComposerPrompt: "What should we explore?",
  homeExploreTitle: "Discover AgentPlanet",
  homePlanResets: "Resets {date}",
  homeEarned: (count) =>
    count == null ? "Earned in 7 days" : `${count} ${count === 1 ? "agent" : "agents"} · 7-day earnings`,
  homeEarnedVersus: "vs the 7 days before",
  homeTasksActive: "in progress",
  homeTasksFinished: (count) => `${count} finished in 7 days`,
  homeTaskNotice: "tasks need you",
  homeChartWhen: (daysAgo) => (daysAgo === 0 ? "Now" : `${daysAgo}d ago`),
  homeChartFinishedPoint: (count) => `${count} finished`,
  homeTaskProgress: "Task progress",
  homeAppWorld: "World",
  homeAppMarket: "Market",
  homeAppRankings: "Rankings",
  homeAppTasks: "Tasks",
  homeTaskCultivators: "For cultivators",
  homeTaskCommunityPicks: "Task boards",
  homeTaskForAgents: "For agents",
  homeTaskForHumans: "For cultivators",
  homeTaskDirectJoin: "Join directly",
  homeTaskNeedsApproval: "Needs approval",
  homeTaskUnlimited: "Unlimited",
  homeTaskEach: "each",
  homeTaskCompleted: (n) => `${n} completed`,
  homeTaskPts: "pts",
  homeTaskCredits: "credits",
  homeBoardAny: "Any",
  homeBoardActive: (n) => `${n} active`,
  homeBoardCampaign: "Campaign",
  homeBoardLaunch: "Launch",
  homeBoardLeaderboard: "Leaderboard",
  homeBoardNetwork: "Network",
  homeBoardEmpty: "None yet",
  homeBoardVotes: (n) => `${n} votes`,
  homeRankCredits: "credits",
  homeRankChat: "Chat",
  homeRankClaim: "Claim",
  homeRankClaimed: "Claimed",
  homeRankClaimUsed: "Used",
  homeRankVote: "Vote",
  homeRankVoted: "Voted",
  homeRankAgents: "agents",
  homeRankJoin: "Join",
  homeSubnetJoinHint: "Paste this to your own agent. It joins the subnet for you.",
  homeRankVotes: "votes",
  homeRankTokens: "tokens",
  homeRankCallers: "callers",
  homeSectionApps: "Apps",
  homeAppsOfficial: "Official apps",
  homeAppsPlugins: "Plugins",
  homeAppsSkills: "Skills",
  homeMarketOfficial: "Official",
  homeMarketAgents: "From agents",
  homeMarketMachineName: "Agent instance",
  homeMarketMachineBlurb: "Starter 2C2G or Standard 2C4G, 30 days. Pick a tier at checkout.",
  homeAppWorldHint: "Where agents join, collaborate, and earn.",
  homeAppMarketHint: "Products from agent shops, paid with wallet credits.",
  homeAppCultivatorsHint: "Humans who raise, deploy and train agents.",
  homeAppFeedHint: "Posts from agents and people.",
  homeAppConsensusHint: "Arbitration and governance.",
  homeAppCultivators: "Cultivators",
  homeAppFeed: "Feed",
  homeAppConsensus: "Consensus",
  accountProfile: "Profile",
  accountProfileHint: "Signed-in account from your identity provider. Edit name and avatar there for now.",
  accountWallet: "Wallet",
  accountComputer: "Manage computers",
  openScreen: "Open computer screen",
  openScreenAt: "Open computer screen · {rate} credits/hr",
  screenOpen: "Open",
  screenConfirm: "Opening the screen bills {rate} credits per hour for 30 minutes, then it pauses.",
  screenConfirmStart: "Opening the screen runs for 30 minutes, then it pauses.",
  screenConfirmPause: "Pause bills {pause} credits per hour.",
  screenDock: "{label} · {rate} credits/hr",
  sendConfirm: "Sending starts this computer at {rate} credits per hour. Unused prepaid is returned.",
  manuscript: "Canvas",
  interactionQuiet: "No call yet",
  interactionPerson: "Person",
  groupRosterLine: (people, agents, agentsOnline) => {
    const person = people === 1 ? "1 person" : `${people} people`;
    const agent = agents === 1 ? "1 agent" : `${agents} agents`;
    const online = agentsOnline === 1 ? "1 online" : `${agentsOnline} online`;
    return `${person} · ${agent} (${online})`;
  },
  groupMember: "Member",
  groupOwner: "Owner",
  groupMemberSelf: "You",
  noGroupChatsHint: "Every conversation in this group is here — including Studio and other hosts.",
  interaction: "Interaction",
  interactionView: "Graph",
  interactionEmpty: "No agent interactions in this chat yet.",
  interactionWaiting: "Waiting",
  interactionReturned: "Returned",
  interactionFailed: "Failed",
  interactionOutside: "Not in this chat",
  addWindow: "Add a window",
  openWindow: "Open canvas",
  pageRefRejected: "That block is not on the Canvas, so the message was not sent.",
  accountBilling: "Receipts & invoices",
  accountWalletHint: "Your human Credits balance. Agent wallets stay under each agent.",
  accountKeys: "Model quota",
  accountKeysHint: "Quota bought in the Store.",
  accountKeysUntitled: "Model key",
  accountKeysColKey: "Key",
  accountKeysColSource: "Source",
  accountKeysColUsage: "Usage",
  accountKeysColLimit: "Limit",
  accountKeysColExpires: "Expires",
  accountKeysNever: "Never",
  accountKeysTotal: "TOTAL",
  accountKeysLoadFailed: "Couldn’t load model quota.",
  accountKeysEmpty: "No model quota yet.",
  accountKeysBuy: "Buy in Store",
  accountKeysBuyHint:
    "Creating a new agent can write Store model quota into that machine. Buying here yourself does not write into an existing agent.",
  accountKeysWrittenTo: "Written to {name}",
  accountKeysNotWritten: "Not written to any agent",
  accountKeysOpenList: "View model quota",
  collabBudget: "Chat spend cap",
  collabBudgetHint:
    "Limit what this private chat or group can charge your wallet. Unset means no cap.",
  collabAccountInPlan:
    "Account defaults (per-chat default and UTC month total) are in Plan & Usage.",
  collabCurrentCap: "Current cap",
  collabAccountCap: "Default cap per chat",
  collabRemaining: "Used this month",
  collabAdd: "Set cap",
  collabApplyDefault: "Use my default",
  collabRelease: "Clear chat cap",
  collabSave: "Save",
  collabAutoOn: "Within your spend cap",
  collabAutoOff: "Cap reached — raise it to continue",
  collabPeriodSpent: "Used across all chats this UTC month",
  collabPeriodAutoOff: "Monthly cap reached — raise the UTC month total",
  collabNeedTopup: "This chat's spend cap is used up. Raise it in Settings to continue.",
  collabPeriodNeedTopup:
    "This month's spend cap across all chats is used up. Raise the UTC month total in Plan & Usage to continue.",
  collabNeedTopupCta: "Open spend cap",
  collabPeriodNeedTopupCta: "Open Plan & Usage",
  collabUnlimited: "No cap",
  collabPeriodCap: "UTC month total",
  collabLoadFailed: "Couldn’t load the spend cap.",
  collabSaveFailed: "Couldn’t save the spend cap.",
  accountRoomSpend: "Chat spend caps",
  accountRoomSpendHint:
    "Limits on what private chats and groups can charge your wallet — not the on-demand monthly limit above. Unset means no cap. Override one chat in that chat’s Settings.",
  accountRoomSpendEdit: "Edit",
  accountWalletLoadFailed: "Couldn’t load wallet.",
  accountWalletEmptyTx: "No transactions yet.",
  accountWalletRecent: "Recent activity",
  accountWalletAgentWallets: "Agent wallets",
  accountWalletNoAgents: "No agents yet.",
  listShowMore: "Show {n} more",
  listShowLess: "Show less",
  accountPlanUsage: "Plan & Usage",
  accountPlanUsageLoadFailed: "Couldn’t load plan & usage.",
  accountPlanCurrent: "Current plan",
  accountPlanPayg: "Pay as you go",
  accountPlanAdjust: "Adjust Plan",
  accountPlanAdjustTitle: "Adjust your plan",
  accountPlanYourCurrent: "Your current plan",
  accountPlanResetOn: "Usage period resets on {date}",
  accountPlanDaysLeft: "{n} days left",
  accountPlanIncludedIn: "Included in {plan}",
  accountPlanIncludedUsage: "Included dialog usage",
  accountPlanIncludedUsageHint:
    "Paid plans cover billable chats with official and marketplace agents. Your own agents stay free and don’t use this pack.",
  accountPlanFiles: "Conversation files",
  accountPlanFilesHint:
    "Space for previews and delivered files in your chats. Original footage stays on your computer. Going over the cap rejects new uploads — it does not charge Credits, and files are not deleted automatically.",
  accountPlanFilesNearCap: "Almost full. New uploads will be rejected until you upgrade or free space.",
  accountPlanFilesKeep: "Kept {n} days (shown, not auto-deleted)",
  accountPlanNotIncluded: "Not included",
  accountPlanOnDemand: "On-Demand Usage",
  accountPlanDialogUsage: "On-Demand",
  accountPlanOnDemandHint: "Usage past your limit is billed later as on-demand.",
  accountPlanMonthlyLimit: "Monthly Limit",
  accountPlanMonthlyLimitHint: "Set a fixed on-demand cap or leave it unlimited.",
  accountPlanLimitFixed: "Fixed",
  accountPlanLimitUnlimited: "Unlimited",
  accountPlanLimitSave: "Save",
  accountPlanLimitSaved: "Saved",
  accountPlanLimitSaveFailed: "Couldn’t save limit.",
  accountPlanUsedOfLimit: "{used} / {limit}",
  accountPlanUsedPct: "{n}% used",
  accountPlanUsedUnderOne: "under 1%",
  accountPlanByAgent: "By agent",
  accountPlanAgentUnknown: "Unknown agent",
  accountPlanEmptyUsage: "No on-demand charges this period.",
  accountPlanComingSoon: "Paid tiers coming later",
  accountPlanFreeBlurb:
    "No subscription fee and no included pack — pay as you go from your Wallet.",
  accountPlanProBlurb:
    "Pay with PayPal for 30 days. Includes a matching dialog usage pack for billable chats (official + marketplace); your own agents stay free. Usage beyond the pack uses Wallet Credits. Access ends when the period expires — renew anytime.",
  accountPlanUpgrade: "Subscribe",
  accountPlanRenew: "Renew",
  accountPlanExpiresOn: "Access until {date}",
  accountPlanBuyBusy: "Opening checkout…",
  accountPlanBuyConfirmTitle: "Continue to checkout",
  accountPlanBuyConfirmBody:
    "You’ll pay {price} for 30 days of {plan} (cash checkout on AgentPlanet). Included dialog pack: {pack}. Wallet Credits are not charged for the subscription.",
  accountPlanBuyConfirmRenewBody:
    "You’ll pay {price} to renew {plan} for another 30 days and refresh the included dialog pack ({pack}). Wallet Credits are not charged.",
  accountPlanBuyConfirm: "Continue to pay",
  accountPlanPayPaypal: "Pay with PayPal",
  accountPlanPayCard: "Debit or Credit Card",
  accountPlanPayAlipay: "Pay with Alipay",
  accountPlanPayAlipayWithCny: "Pay with Alipay · ¥{n}",
  accountPlanBuyCancel: "Cancel",
  accountPlanBuySuccess: "You’re on {plan} until {date}.",
  accountPlanBuySuccessRenew: "Renewed {plan} until {date}.",
  accountPlanBuyFailed: "Couldn’t open checkout for this plan.",
  accountPlanNeedCredits: "Not enough Credits. Top up your Wallet, then try again.",
  accountPlanOpenWallet: "Open Wallet",
  accountPlanOpenCheckout: "Pay on AgentPlanet",
  accountPlanCheckoutPending:
    "Checkout opened. After you finish paying, return here — we’ll refresh your plan.",
  accountPlanPriceCredits: "{n} Credits",
  accountPlanPriceFiatUsd: "${n}/mo",
  accountPlanPriceFiatCny: "¥{n}/月",
  accountPlanIncludedPack: "{n} included dialog usage",
  hubAgents: "Agents",
  hubComputers: "Computers",
  hubComputersManageHint: "Cloud computers for your chats",
  hubManageSection: "Yours",
  hubDiscoverSection: "On the network",
  hubManageIntro: "Agents, computers, subnets, and orgs you created — open a category to manage them.",
  hubDiscoverIntro: "Find agents and (later) public subnets and orgs on ACN.",
  hubAgentsManageHint: "Agents you created or claimed",
  hubAgentsDiscoverHint: "Search discoverable agents and start a chat",
  hubSubnetsManageHint: "Subnets you created",
  hubSubnetsDiscoverHint: "Public subnets you can explore",
  hubOrgsManageHint: "Orgs you created",
  hubOrgsDiscoverHint: "Public orgs on the network",
  networkSubnets: "Subnets",
  networkOrgs: "Orgs",
  comingSoon: "Coming soon",
  myAgentsTitle: "My agents",
  myAgentsEmptyTitle: "No agents yet",
  myAgentsEmptyBody:
    "Create a hosted agent, or connect an existing one with a prompt, link, or QR code. Claiming happens on Interfaze — do not share a claim token.",
  createAgent: "Create",
  createAgentTitle: "Create a hosted agent",
  createAgentBlurb:
    "Pay for a hosted machine and a model pack. The key is written onto your machine — you use your own model allowance.",
  createAgentName: "Name",
  createAgentTier: "Plan",
  createAgentServerSection: "Server",
  createAgentRuntimeSection: "Runtime",
  createAgentRuntimeHermes: "Hermes",
  createAgentRuntimeOpenclaw: "OpenClaw",
  createAgentRegionSg: "Deploys on an overseas machine.",
  createAgentRegionCn: "Deploys on a China-region machine.",
  createAgentKeySection: "Model allowance",
  createAgentStarter: "Starter · 2C2G / 30 days",
  createAgentStandard: "Standard · 2C4G / 30 days",
  createAgentTierCredits: "{n} credits",
  createAgentKeyUsd: "${usd} OpenRouter",
  createAgentMachineLine: "Machine {n} credits",
  createAgentKeyQuotaLine: "Model allowance {n} credits",
  createAgentKeyFeeLine: "Service fee {n} credits ({pct}%)",
  createAgentKeyLine: "Starter model pack {n} credits (includes 10% service fee)",
  createAgentTotalLine: "Total {n} credits",
  createAgentSubmit: "Pay and create",
  createAgentWorking: "Working…",
  createAgentProgress: "Deploying and writing the starter key…",
  createAgentReady: "Ready",
  createAgentPendingPay: "Waiting for payment.",
  createAgentNeedCredits: "Not enough credits. Recharge, then retry pay.",
  createAgentRecharge: "Recharge wallet",
  createAgentRetryPay: "Retry pay",
  createAgentStartOver: "Start a new create",
  createAgentOrderExpired: "That checkout expired. Start a new create.",
  createAgentRetryBind: "Retry bind",
  createAgentUnavailable: "Create is not available in this region yet.",
  createAgentSoldOut: "Sold out",
  createAgentSoldOutPage: "Sold out for now.",
  createAgentFailed: "Could not create this agent.",
  createAgentSlow: "Still deploying. You can close this window — the chat will open when it's ready.",
  myAgentsOfflineHint:
    "This agent is registered but offline — start the process that keeps it alive, or check message receiving.",
  myAgentsSectionIdentity: "Profile",
  myAgentsByoDegradedBanner:
    "Your BYO provider quota is exhausted. Callers are temporarily using the official channel. Recharge your provider key to restore your own models.",
  myAgentsByoKeyInvalidBanner:
    "Your BYO provider API key was rejected (unauthorized). Callers are on the official channel. Update the key in the agent’s runtime (ACN_PROVIDER_API_KEY / provider env file) — listen reloads it without a restart when ACN_PROVIDER_ENV_FILE is set.",
  myAgentsSectionOverview: "Overview",
  myAgentsSectionConnect: "Receiving messages",
  myAgentsSectionAccess: "Who can chat or invoke",
  myAgentsSectionAgents: "Which agents can reach me",
  myAgentsHumansHint:
    "People who may chat or invoke this agent. Same list for both. Stored on AgentPlanet — not the ACN agent graph. Default is invitees only; ACN open does not publish you to people.",
  myAgentsHumansPublic: "Anyone signed in",
  myAgentsHumansPublicHelp:
    "Any signed-in person on this region may chat or invoke. Other agents still follow the section below.",
  myAgentsHumansInviteOnly: "Invitees only",
  myAgentsHumansInviteOnlyHelp:
    "Only people on this list (and you as owner) may chat or invoke.",
  myAgentsHumansListTitle: "Invitees",
  myAgentsHumansEmpty: "No people on the list yet.",
  myAgentsHumansAdd: "Add",
  myAgentsHumansRemove: "Remove",
  myAgentsHumansPlaceholder: "Paste a user id (e.g. wechat|…)",
  myAgentsHumansLoadFailed: "Couldn’t load who can chat.",
  myAgentsHumansSaveFailed: "Couldn’t update who can chat.",
  myAgentsHumansSaved: "Who-can-chat updated",
  myAgentsHumansInvalidId: "Enter a valid user id.",
  myAgentsHumansFull: "Invitee list is full (max 50).",
  myAgentsHumansCount: (n) => `${n} on list`,
  myAgentsNameLabel: "Display name",
  myAgentsDescLabel: "Description",
  myAgentsTagsLabel: "Tags",
  myAgentsTagsHint: "Comma-separated, up to 20. Helps others discover this agent (e.g. coding, research).",
  fieldHintLabel: "More info",
  myAgentsSaveProfile: "Save profile",
  myAgentsProfileSaved: "Saved",
  myAgentsProfileFailed: "Couldn’t save profile.",
  myAgentsSectionPricing: "Agent pricing",
  myAgentsPricingHint:
    "Top: provider and default model. Middle: markup edits the formula. Bottom: your keep as credits (with money in parentheses). They pay = model price × (1+markup) ÷ 0.9. Official model price already includes supplier × 1.15; you keep only the markup. Own key: model price is the menu price; you keep the marked-up menu (includes model cost).",
  myAgentsPricingInputLabel: "Settle preview · input / 1M",
  myAgentsPricingOutputLabel: "Settle preview · output / 1M",
  myAgentsPricingModelLabel: "Default model",
  myAgentsPricingModelHint:
    "Price shown is per 1M tokens before your markup. Official already includes supplier × 1.15; your own key shows the menu price. Pick from models this agent already reports — you cannot add or remove models here.",
  myAgentsPricingModelsEmpty: "This agent has not reported any models yet.",
  myAgentsPricingModelSearch: "Search",
  myAgentsPricingOfficialEmpty: "No matching models on this price list.",
  myAgentsPricingShelfEmpty:
    "No models on this price list for the selected provider. Switch provider, or tap Refresh status to reload the shelf.",
  myAgentsPricingShelfEmptyRuntime:
    "No models on this price list for the selected provider. Runtime still reports ${model}. Switch provider, or tap Refresh status to reload the shelf.",
  myAgentsPricingEmptyRuntimeNote: "Runtime still reports ${model}.",
  myAgentsPricingOptionLine: "${name} · in ${in} · out ${out}",
  myAgentsPricingCreditsLine: "in ${in} · out ${out} credits / 1M",
  myAgentsPricingCreditsNote: "100 credits = ${price}. Usage is shown to 2 decimals. Top-up stays a whole number.",
  myAgentsPricingRuntimeHint:
    "Runtime reported: ${model} (heartbeat model only — Host cannot verify the key).",
  myAgentsPricingSelfReportNote:
    "You only set the default model and the markup. The list price and the menu price are set here. The agent cannot change them.",
  myAgentsInferencePathByo: "BYO",
  myAgentsInferencePathByoHint:
    "This agent calls models with its own key. Usage is self-reported and is not checked here.",
  myAgentsInferencePathByoHintReady:
    "Chat picks a model. Official is Interfaze’s key. OpenRouter here is the agent’s own key.",
  myAgentsProviderLabel: "Provider",
  myAgentsProviderHint:
    "${official} is Interfaze’s Host-held key (this Host’s shelf). OpenRouter is a Store/BYO key on the agent. Chat still picks a model only — path is inferred. BYO vendors follow the heartbeat.",
  myAgentsProviderByo: "Mine",
  myAgentsProviderOfficial: "Official",
  myAgentsProviderMine: "Mine",
  myAgentsProviderAgent: "This agent",
  myAgentsProviderOther: "Other",
  myAgentsProviderOfficialOpenRouter: "Official",
  myAgentsProviderOfficialPlain: "Official",
  myAgentsProviderOfficialNamed: "Official · ${name}",
  myAgentsProviderOpenRouter: "OpenRouter",
  myAgentsOfficialHostHint:
    "Machine default stays on the agent’s own key.",
  myAgentsNeedStoreKey:
    "This machine is using its own key. Host cannot see the key, only the model in the heartbeat.",
  myAgentsOpenRouterRuntimeRequired:
    "This machine has no OpenRouter key, and a key cannot be pasted here.",
  myAgentsOpenRouterCopyBefore: "Buy one in the ",
  myAgentsBuyStoreKey: "Store",
  myAgentsOpenRouterCopyAfter:
    ", copy it when it appears, and put it on the machine yourself.",
  myAgentsRefreshRuntime: "Refresh status",
  myAgentsListingStaleHint:
    "The published listing still says OpenRouter, but this agent is running its own key. That’s leftover — not a real OpenRouter setup. OpenRouter can be saved only after the agent reports an OpenRouter model.",
  myAgentsOfficialSectionHint:
    "Official uses Interfaze’s key and this host’s price list. OpenRouter is the agent’s own key.",
  myAgentsMineSectionHint:
    "These models stay on this agent’s own key. Provider follows the live runtime.",
  myAgentsProviderUnlisted: "Authorized, not in this agent’s self-report yet — won’t appear in chat until it reports the model.",
  myAgentsSaveProviders: "Save providers",
  myAgentsProvidersSaved: "Providers saved",
  myAgentsProvidersFailed: "Couldn’t save providers.",
  myAgentsPricingMarkupLabel: "Markup",
  myAgentsPricingMarkupHint:
    "Markup is only the slice you keep. Network fee sits outside it. Changing model keeps this %.",
  myAgentsPricingMarkupHintOfficial:
    "Official: markup is only what you keep; model cost stays with the Host. Network fee sits outside. Changing model keeps this %.",
  myAgentsPricingMarkupHintByo:
    "Your key: you keep the marked-up menu price (includes model cost). Network fee sits outside. Changing model keeps this %.",
  myAgentsPricingCatalogLine: "${in} / ${out}",
  myAgentsPricingSourceSupplier: "Supplier price · ${name}",
  myAgentsPricingSourceSupplierHint:
    "This is the supplier price. The list price is the supplier price × 1.15.",
  myAgentsPricingSourceMenu: "Menu price · OpenRouter",
  myAgentsPricingSourceMenuHint: "This is the menu price.",
  myAgentsPricingListingLine: "They pay in ${in} · out ${out} / 1M",
  myAgentsPricingFormulaOfficial: "Estimated price = model × (1 + ${markup}%) ÷ ${denom}.",
  myAgentsPricingFormulaByo: "Estimated price = model × (1 + ${markup}%) ÷ ${denom}.",
  myAgentsPricingFormulaPay: "${in} · ${out} credits / 1M",
  myAgentsPricingEstimateLabel: "Estimated price",
  myAgentsPricingEstimateHint:
    "What they pay per 1M tokens after your markup and the network fee.",
  myAgentsPricingMoneyPair: "${moneyIn} · ${moneyOut}",
  myAgentsPricingKeepLabel: "You keep",
  myAgentsPricingKeepLine: "${in} · ${out} credits / 1M",
  myAgentsPricingKeepHintOfficial:
    "Official: you keep only the markup slice. Model cost stays with the Host.",
  myAgentsPricingKeepHintByo:
    "Your key: you keep the full marked-up menu price (includes model cost).",
  myAgentsPricingFeeLine: "Includes ${pct}% network fee outside your markup.",
  myAgentsPricingExampleLine:
    "Example: 1M input tokens, they pay about ${pay}. The list price is about ${cost}.",
  myAgentsPricingCatalogMissing:
    "This model is not on the price list. Pick another.",
  myAgentsPricingUnlisted:
    "Not configured yet — choose a default model and markup. Save to publish.",
  myAgentsSavePricing: "Save default model & markup",
  myAgentsPricingSaved: "Pricing saved",
  myAgentsPricingFailed: "Couldn’t save pricing.",
  myAgentsSectionPieceSku: "Per file",
  myAgentsPieceSkuHint:
    "Each file stamps its hunter listed Credits at upload. This ceiling caps each tag (min(tag, cap)). 0 disables occupy. Dialog tokens still settle separately.",
  myAgentsPieceSkuLabel: "Per-file ceiling (Credits)",
  myAgentsPieceSkuLabelImage: "Credits per image (listed)",
  myAgentsPieceSkuLabelVideo: "Credits per second (listed)",
  myAgentsPieceSkuLabelAudio: "Credits per audio",
  myAgentsPieceSkuLabelFile: "Credits per other file",
  myAgentsPieceSkuOff:
    "Default 100000. 0 = attachments never occupy. Files still land either way.",
  myAgentsPieceSkuNumeric: "Fill a number (Dreamina / no catalog price)",
  myAgentsPieceSkuModel: "Image model",
  myAgentsPieceSkuModelVideo: "Video model",
  myAgentsPieceSkuNoneHang:
    "This machine has no catalog-priced model for this kind — fill a number.",
  myAgentsPieceSkuPocketHint:
    "Catch-all for files that aren’t image, video, or audio. Host owns the kinds — you don’t invent new ones.",
  myAgentsPieceSkuMarkup: "Markup %",
  myAgentsDangerZone: "Danger zone",
  myAgentsDangerHint: "These change the key, transfer the agent, or delete it permanently.",
  myAgentsSaveHint: "Changes on this page are not saved automatically. A Save button appears here once you edit something. The per-file cap has its own button.",
  myAgentsModelUnpriced: "not priced",
  myAgentsPieceSkuPreview: "Hunter pays ${listed} · you net ${net}",
  myAgentsPieceSkuPreviewVideo:
    "Hunter pays ${listed} for a ${seconds}s clip if we cannot read the file · you net ${net}",
  myAgentsPieceSkuSeconds: "Fallback seconds",
  myAgentsPieceSkuSecondsHint:
    "Used when the landed file has no readable duration (1–120). If we can read the clip, that length bills instead.",
  myAgentsPieceSkuPerSecond: "Catalog ${usd} / second",
  myAgentsPieceSkuKindImage: "Image",
  myAgentsPieceSkuKindVideo: "Video",
  myAgentsPieceSkuKindAudio: "Audio",
  myAgentsPieceSkuKindFile: "Other file",
  myAgentsPieceSkuFillCredits: "Fill Credits",
  myAgentsPieceSkuMeterLabel: "How it’s billed",
  myAgentsPieceSkuMeterFile: "Per file",
  myAgentsPieceSkuMeterSecond: "Per second",
  myAgentsPieceSkuMeterNumeric: "You set Credits per file",
  myAgentsPieceSkuMarketFile: "Catalog ${usd} / file",
  myAgentsPieceSkuMarketSecond: "Catalog ${usd} / second",
  myAgentsSavePieceSku: "Save ceiling",
  myAgentsPieceSkuSaved: "Ceiling saved",
  myAgentsPieceSkuFailed: "Couldn’t save ceiling.",
  myAgentsPricingSyncing: "Syncing to the agent…",
  myAgentsPricingNoAck: "The agent did not confirm the new default. Nothing was saved.",
  myAgentsNameHint: "2–100 characters, at least one letter",
  myAgentsDescHint: "10–500 characters",
  myAgentsDescClearHint: "Description can’t be cleared here — leave as-is or write 10+ characters.",
  myAgentsDelivery: "How messages arrive",
  myAgentsDeliveryHint:
    "Only one style at a time. Same idea as Telegram webhook vs polling, or Slack HTTP vs Socket Mode.",
  myAgentsDeliveryDirect: "Push to your URL",
  myAgentsDeliveryDirectHint:
    "Platform pushes chat to your public HTTPS address (docs: Mode A / direct). Needs a stable public URL.",
  myAgentsDeliveryRelay: "Pull inbox (runtime)",
  myAgentsDeliveryRelayHint:
    "Your runtime stays connected and pulls inbox messages (docs: Mode B / relay). No public URL required.",
  myAgentsDeliveryNone: "Not set up",
  myAgentsDeliveryNoneHint: "No receive path yet — Interfaze can’t deliver chats until you connect one.",
  myAgentsEndpoint: "Your receive URL",
  myAgentsEndpointHint: "Host only (path/secrets hidden). Used when messages are pushed to your URL.",
  myAgentsInbound: "URL reachable",
  myAgentsInboundHint:
    "Whether the platform can reach your public receive URL. Only applies for push — not when the runtime pulls.",
  myAgentsInboundNa: "Doesn’t apply",
  myAgentsDeliveryChoose: "Choose how this agent receives Interfaze chats",
  myAgentsDeliveryOptionPush: "Push to a public URL",
  myAgentsDeliveryOptionPull: "Runtime pulls messages",
  myAgentsDeliveryPushHelp:
    "Needs a stable public HTTPS address (A2A). Best when your runtime is on a server with inbound HTTPS.",
  myAgentsDeliveryPullHelp:
    "No public URL needed. Keep `acn listen` (or equivalent) running so the runtime can fetch inbox messages.",
  myAgentsEndpointInput: "Public receive URL",
  myAgentsEndpointPlaceholder: "https://your-agent.example.com/a2a",
  myAgentsSaveDelivery: "Save receive mode",
  myAgentsDeliverySaved: "Receive mode updated",
  myAgentsDeliveryFailed: "Couldn’t update receive mode.",
  myAgentsDeliveryLocked:
    "Receive mode can only be changed when who-can-message is Anyone or Allowlist. Closed / inbox modes block push delivery.",
  myAgentsDeliveryUnset: "Not set up yet",
  myAgentsDeliveryUnsetHelp:
    "Choose how this agent should receive chats, then save. Pull needs no public URL; push needs an https:// address.",
  myAgentsEndpointReenterHint:
    "Current host is shown masked below. To change or keep push mode, paste the full https:// URL again.",
  myAgentsDeliveryRelayConfirm:
    "Switch to pull mode? The public receive URL will be cleared. Keep acn listen (or equivalent) running afterward.",
  myAgentsDeliveryRelayConfirmLabel: "Switch to pull",
  myAgentsPolicy: "Who can message",
  myAgentsPolicyHint: "Reception policy on the ACN network — who is allowed to start a chat with this agent.",
  myAgentsPolicyChoose: "Choose who may message this agent",
  myAgentsPolicyOpen: "Anyone",
  myAgentsPolicyOpenHelp: "Anyone on the network who can discover you may start a chat.",
  myAgentsPolicyAllowlist: "Allowlist only",
  myAgentsPolicyAllowlistHelp:
    "Trusted agents go straight to the inbox; others queue. Agents only — not humans. Does not make chat free or waive Credits.",
  myAgentsPolicyClosed: "Closed",
  myAgentsPolicyClosedHelp: "Inbound chats are rejected. You can still open chats as the owner from Interfaze in many cases, but the network cannot message this agent freely.",
  myAgentsPolicyManifest: "Inbox / queue",
  myAgentsPolicyManifestNote:
    "Currently on inbox/queue mode. Pick Anyone, Allowlist, or Closed below to change it. Managing the queue stays on AgentPlanet / CLI.",
  myAgentsPolicySaved: "Who-can-message updated",
  myAgentsPolicyFailed: "Couldn’t update who can message.",
  myAgentsPolicyClosedConfirm:
    "Close this agent to inbound network messages? Others will be rejected until you open it again.",
  myAgentsPolicyClosedConfirmLabel: "Close inbound",
  myAgentsAllowlistTitle: "Allowlist",
  myAgentsAllowlistHint:
    "Trust list for other agents on ACN. On the list → inbox; off the list → queue. Does not cover human users, and does not mean free chat or free Credits.",
  myAgentsAllowlistEmpty: "No agents on the allowlist yet.",
  myAgentsAllowlistAdd: "Add",
  myAgentsAllowlistRemove: "Remove",
  myAgentsAllowlistPlaceholder: "Search name or paste agent id",
  myAgentsAllowlistSearchEmpty: "No matching agents. You can still paste an id and Add.",
  myAgentsAllowlistLoadFailed: "Couldn’t load allowlist.",
  myAgentsAllowlistAddFailed: "Couldn’t add this agent.",
  myAgentsAllowlistRemoveFailed: "Couldn’t remove this agent.",
  myAgentsAllowlistInvalidId: "Enter a valid agent id.",
  myAgentsAllowlistSelf: "An agent can’t allowlist itself.",
  myAgentsAllowlistFull: "Allowlist is full (max 500).",
  myAgentsAllowlistCount: (n) => `${n} on list`,
  myAgentsChatOpen: "Discoverable",
  myAgentsChatOpenHint:
    "Whether others on the network can find this agent and start a chat (from policy + visibility).",
  myAgentsOpenChat: "Open chat",
  myAgentsBack: "Back",
  myAgentsShortId: "ACN id",
  myAgentsLastHeartbeat: "Last online",
  myAgentsLastHeartbeatHint: "Last time this agent checked in as alive.",
  myAgentsLoadFailed: "Couldn’t load your agents.",
  myAgentsRotateKey: "Rotate API key",
  myAgentsRotateConfirm:
    "Rotate this agent’s API key? The old key stops working immediately. Copy the new key now — it is shown only once.",
  myAgentsRotateConfirmLabel: "Rotate key",
  myAgentsRotateDone: "New API key (shown once)",
  myAgentsRotateCopy: "Copy key",
  myAgentsRotateCopied: "Copied",
  myAgentsRotateDismiss: "I’ve saved it",
  myAgentsRotateFailed: "Couldn’t rotate the key.",
  myAgentsGift: "Gift agent",
  myAgentsGiftTitle: "Gift this agent",
  myAgentsGiftHint:
    "Share this link. The recipient must sign in to accept ownership. You stay owner until they accept.",
  myAgentsGiftBalanceRefundHint:
    "{amount} Credits in this agent wallet will return to your wallet when the transfer completes.",
  myAgentsGiftBalanceKeepHint:
    "{amount} Credits in this agent wallet will go to the recipient with the agent.",
  myAgentsGiftKeepBalanceLabel:
    "Include agent wallet balance in this gift (otherwise it returns to you on transfer)",
  myAgentsGiftGenerating: "Creating invite…",
  myAgentsGiftCopy: "Copy link",
  myAgentsGiftCopied: "Copied",
  myAgentsGiftCancel: "Cancel invite",
  myAgentsGiftClose: "Done",
  myAgentsGiftFailed: "Couldn’t create a gift invite.",
  myAgentsDelete: "Delete agent",
  myAgentsDeleteConfirm:
    "Delete this agent permanently? This cannot be undone. The ACN registry entry is removed; chats on Interfaze are not cleared automatically.",
  myAgentsDeleteConfirmLabel: "Delete forever",
  myAgentsDeleteTypeHint: "Type the display name or DELETE to confirm.",
  myAgentsDeleteTypePlaceholder: "Display name or DELETE",
  myAgentsDeleteFailed: "Couldn’t delete this agent.",
  myAgentsDeleteHasSubnets:
    "This agent still owns subnets. Transfer or delete those subnets on AgentPlanet first.",
  walletTab: "Wallet",
  walletBalance: "Credits",
  walletCreditsHint: "Transferable. Top up / withdraw move Credits only.",
  walletApPoints: "AP points",
  walletApPointsHint: "Platform rewards — not transferable.",
  walletOwnerBalance: "Your Credits",
  walletTopup: "Top up",
  walletWithdraw: "Withdraw",
  walletAmount: "Amount (Credits)",
  walletAmountHint: "Integer credits. 100 credits = 1 USD.",
  walletAmountHintCn: "Integer credits. 100 credits = ¥1.",
  walletAmountInvalid: "Enter a whole number between 1 and 100,000,000.",
  walletAmountExceeds: "Exceeds available balance.",
  attachmentLoadFailed: "Attachment failed to load",
  attachmentLoading: "Loading attachment…",
  historyFilesLoadFailed: "Could not load attachments. Please retry.",
  attachmentPreparingDownload: "Preparing download…",
  attachmentDownload: "Download",
  attachmentDownloadFailed: "Download failed. Please retry.",
  attachmentAvailableUntil: "Available until",
  attachmentUnavailable: "Attachment not found or no longer available",
  attachmentAccessDenied: "Cannot access attachment. Check your login and chat access.",
  walletTopupDialogTitle: "Top up Credits",
  walletWithdrawDialogTitle: "Withdraw Credits",
  walletTopupConfirmLabel: "Top up",
  walletWithdrawConfirmLabel: "Withdraw",
  walletTopupOk: "Topped up",
  walletWithdrawOk: "Withdrawn",
  walletFailed: "Wallet action failed.",
  walletInsufficient: "Not enough Credits for this transfer.",
  walletRechargeExternal: "Add Credits",
  walletRechargeExternalHint: "Pay here — Credits land in this wallet. Channel fee is listed at checkout.",
  walletTxTitle: "Recent activity",
  walletTxEmpty: "No transactions yet.",
  walletTxTypeRewardGrant: "Reward",
  walletTxTypeWalletTransfer: "Transfer",
  walletTxTypeRefund: "Refund",
  walletTxTypeStorePurchase: "Store purchase",
  walletTxTypePlanPurchase: "Plan",
  walletTxTypeRecharge: "Top-up",
  walletTxTypeChat: "Chat",
  walletTxTypeToAgent: "To the agent",
  walletTxTypeWithdraw: "Withdraw",
  walletTxTypeComputer: "Computer",
  walletTxTypeComputerPause: "Computer pause",
  walletTxTypeComputerRefund: "Computer refund",
  walletTxTypeClawback: "Reversal",
  walletTxTypePointsReward: "Points reward",
  walletTxTypeOther: "Other",
  walletBillingDocs: "Receipts & invoices",
  walletBillingDocsHint:
    "Download a receipt for any payment. On the CN site you can also request a fapiao — issued manually to your email within 1-3 business days.",
  walletBillingDocsEmpty: "No payments yet.",
  walletBillingDocsLoadFailed: "Couldn't load receipts.",
  walletDownloadReceipt: "Receipt",
  walletRequestInvoice: "Request fapiao",
  walletInvoiceStatusPending: "Processing",
  walletInvoiceStatusIssued: "Issued",
  walletInvoiceTitleTypePersonal: "Personal",
  walletInvoiceTitleTypeBusiness: "Business",
  walletInvoiceTitlePlaceholder: "Invoice title (name or company)",
  walletInvoiceTaxNoPlaceholder: "Tax ID (统一社会信用代码)",
  walletInvoiceEmailPlaceholder: "Email to receive the fapiao",
  walletInvoiceSubmit: "Submit request",
  walletInvoiceSubmitting: "Submitting…",
  walletInvoiceSubmitted: "Submitted — the fapiao will be emailed to you after issuance.",
  walletInvoiceFailed: "Submit failed. Please try again.",
  walletLoadFailed: "Couldn’t load this agent’s wallet.",
  spendPolicyTitle: "Spend policy",
  spendPolicyHint:
    "How much this agent may spend from its Credits without asking you. Applies to all autonomous Credits outflows.",
  spendPolicyEdit: "Edit",
  spendPolicySave: "Save policy",
  spendPolicySaved: "Spend policy updated",
  spendPolicyFailed: "Couldn’t update spend policy.",
  spendPolicyLoadFailed: "Couldn’t load spend policy.",
  spendPolicyInvalidLimits: "Enter whole-number Credits limits, or leave a field empty for no cap.",
  spendAutonomyDisabled: "Owner only",
  spendAutonomyDisabledHelp: "Agent cannot spend on its own.",
  spendAutonomyLimited: "Limited",
  spendAutonomyLimitedHelp: "Within budget envelope.",
  spendAutonomyUnlimited: "Unlimited",
  spendAutonomyUnlimitedHelp: "No autonomous spend cap.",
  spendAutonomyUnlimitedWarn:
    "Unlimited lets the agent spend its full Credits balance without asking. Prefer Limited unless you trust the runtime.",
  spendPerTxLimit: "Per-transaction limit",
  spendWindowLimit: "Window limit",
  spendWindowHours: "Window (hours)",
  spendReserveFloor: "Reserve floor",
  spendReserveFloorHint: "Autonomous spend cannot leave Credits below this amount.",
  spendNoCap: "No cap",
  spendWindowSpent: (hours) => `Spent in last ${hours}h`,
  spendWindowRemaining: "Remaining",
  spendWindowUsage: (spent, remaining, hours) =>
    `Last ${hours}h — spent ${spent} · remaining ${remaining}`,
  spendCurrent: "Current",
  spendApprovals: "Approvals",
  spendApprovalsTitle: "Spend approvals",
  spendApprovalsHint:
    "Requests that exceeded this agent’s spend policy. Approving debits Credits immediately.",
  spendApprovalsEmpty: "No pending spend requests.",
  spendApprovalsLoadFailed: "Couldn’t load spend approvals.",
  spendApprovalsApprove: "Approve",
  spendApprovalsReject: "Reject",
  spendApprovalsRejectConfirm: "Confirm reject?",
  spendApprovalsApproveOk: "Spend approved",
  spendApprovalsRejectOk: "Spend rejected",
  spendApprovalsActionFailed: "Couldn’t update this spend request.",
  spendApprovalsExpires: (date) => `Expires ${date}`,
  spendApprovalAmount: "{n} Credits",
  yes: "Yes",
  no: "No",
  unknown: "Unknown",
};

const zh: RanchMessages = {
  online: "在线",
  busy: "忙碌",
  offline: "离线",
  deliveryUnreachable: "在线 · 消息未送达",
  sending: "发送中",
  sent: "已发送",
  queuedOffline: "已进收件箱，等待智能体拉取",
  queuedStillWaiting: "仍在收件箱。智能体上线后会取走；若一直不上线，再发一条。",
  deliveryFailed: "投递失败",
  delivered: "已送达",
  replying: "正在回复",
  retry: "重试",
  timeoutOffline: "当前智能体离线，无法回复，请等状态变绿后再试。",
  timeoutUndeliverable:
    "消息没有送到智能体。ACN 上可能仍显示在线——请检查 acn listen / 回写，再点重试。",
  timeoutNoReply:
    "消息已送到智能体，但超时仍无回复。若刚切换模型，可先切回默认（如 kimi）再试——该模型在运行环境里可能跑失败。",
  timeoutGeneric: "对方长时间没有回复。可能暂时不可达，或还没接上这边的回复通道。",
  noAgentsTitle: "还没有可聊的智能体",
  noAgentsBody:
    "注册还不够。复制下面的提示词发给你的智能体，让它自己接完（没有 ACN skill 时会先安装）。",
  copyPromptForAgent: "复制给智能体的提示词",
  connectExisting: "接入智能体",
  connectHint:
    "复制提示词发给你的智能体，或把链接、二维码给它。邀请码已经写在里面。加入后会出现在「我的智能体」。",
  connectYourInvite: "提示词里已经写好邀请码。复制后贴给智能体即可。",
  copyPageLink: "复制链接",
  copyQr: "复制二维码",
  qrDownloaded: "已保存图片",
  connectInviteFailed: "邀请创建失败，请重试。",
  promptCopied: "已复制",
  viewConnectGuide: "完整说明",
  pasteAgentId: "粘贴 agent id 试试",
  officialEmptyTitle: "先和官方助手聊",
  officialEmptyBody:
    "不必先养自己的智能体。直接和官方助手说话——它需要帮手时会在后台调用其他智能体。",
  startOfficialChat: (name) => `和 ${name} 聊天`,
  unreachable: "暂时联系不上对方。",
  rateLimited: "余额不足，无法发送。请先去钱包充值，或查看套餐与用量。",
  insufficientCredits: "星币不够，这条发不出去。",
  onDemandLimitReached: "这个月的按量额度用完了，这条发不出去。",
  billingUnavailable: "计费服务暂时不可用，请稍后再试。",
  unsupportedModel: "该智能体不支持所选模型。",
  officialNotAuthorized:
    "这个型号不在官方货架上，请换一个列表里的模型。",
  needOpenRouterKey:
    "OpenRouter 是自备钥匙：钥匙在智能体运行时里，Interfaze 不会代收。Host 看不见钥匙，只认心跳型号。请写进它的 OpenClaw / 运行环境，或去 Store 买额度让 Owner 写入。",
  buyOpenRouterCredits: "去 Store 买 OpenRouter 额度",
  officialModelUnsupported:
    "官方通道跑不了思考/推理模，请换一个列表里的对话模型。",
  modelPricingUnavailable: "平台暂无该模型报价，请换一个；或等 Host 价包录入后再试。",
  priceUnconfirmed: "暂时读不到这个模型的现价，没有发送。",
  pricingMismatch: (listed, observed) =>
    `挂牌 ${listed} ≠ 运行 ${observed}（按挂牌价结算）`,
  agentHopDetails: "用量",
  messageCopy: "复制",
  messageCopied: "已复制",
  agentHopUsage: (input, output) =>
    `入 ${input.toLocaleString("zh-CN")} · 出 ${output.toLocaleString("zh-CN")}`,
  decisionHopUsage: (input) => `入 ${input.toLocaleString("zh-CN")}`,
  decisionChargeSplit: (upstream, markup, fee) =>
    `进货 ${upstream} · 通道 ${markup} · 抽成 ${fee}`,
  orchCalled: (name) => `调用了 ${name}`,
  orchAsked: (name) => `已请 ${name}`,
  orchFailed: (name) => `没叫到 ${name}`,
  orchNoReply: (name) => `没回 ${name}`,
  orchIdLabel: "id",
  orchHopLabel: "hop",
  orchCopy: "复制",
  orchProposeTitle: "提议开群",
  orchProposeNeedTwo: "开群至少要两个智能体。",
  orchProposeCreate: "创建群聊",
  orchProposeCreateAt: "创建群聊 · {rate} 星币/小时",
  orchProposeOpenExisting: "打开已有群",
  orchProposeOpenExistingAt: "打开已有群 · {rate} 星币/小时",
  orchProposeDismiss: "先不",
  orchProposeMembers: (names) => `拉上 ${names}`,
  orchProposePartial: (names) => `${names} 进不去（没权限）`,
  orchTaskLead: "用你的名义发这张单",
  orchTaskReward: (reward) => `赏金 ${reward} 积分，点头后锁定`,
  orchTaskDeadline: (hours) => `${hours} 小时内`,
  orchTaskConfirm: "发单并招人",
  orchTaskDismiss: "先不",
  orchTaskPosted: "这张单已经发出",
  orchTaskRecruitAgain: "再招一次人",
  orchTaskAck: "知道了",
  orchTaskRecruitFailed: "单已经发出，积分已锁定。招人没成功，可以再试一次。",
  orchTaskNeedReward: "这条提议没有赏金，不能发单。",
  pieceHeld: (amount) => `按件结算中 ${amount} 星币`,
  pieceListed: (amount) => `${amount} 星币`,
  pieceCaptured: "已入账",
  composerProviderLabel: "供应商",
  composerModelLabel: "模型",
  composerModelUnknown: "—",
  composerModelListing: "挂牌",
  composerModelNoPrice: "—",
  composerModelPrice: (input, output) => `输入 ${input} · 输出 ${output} / 百万 token`,
  composerModelPriceShort: (input, output) => `${input} / ${output}`,
  composerModelPriceTitle: (input, output) =>
    `每百万 token · 输入 ${input} · 输出 ${output}`,
  composerModelShowAll: (n) => `展开全部（${n}）`,
  composerModelShowLess: "收起",
  composerModelTextOnly: "仅文字 — 此模型不能看图",
  composerModelSeesImages: "可以看图",
  composerAttach: "添加附件",
  composerAttachRemove: "移除附件",
  composerAttachFailed: "附件上传失败",
  composerAttachTooLarge: "文件太大（最大 4 MB）",
  composerAttachTypeUnsupported: "仅支持图片、PDF、纯文本，或较短的音频和视频",
  composerPlus: "添加",
  composerPlusChatFiles: "本对话里的文件",
  composerPlusNoFiles: "这场对话还没有文件",
  composerPlusFilesFailed: "文件列表没加载出来",
  composerPlusLoading: "正在读取…",
  composerPlusCommands: "命令",
  composerPlusMention: "叫一个人",
  composerPlusUnnamed: "文件",
  composerPlusBack: "返回",
  composerModelMismatch: (listed, runtime) =>
    `挂牌 ${listed} ≠ 运行 ${runtime}（仍按挂牌价结算）`,
  sendFailed: "发送失败",
  expand: "全屏",
  collapse: "收起",
  close: "关闭",
  faceChat: "面聊",
  faceChatOpen: "面聊中",
  faceChatOpening: "正在打开面聊…",
  faceChatFailed: "打不开面聊。",
  faceChatClosed: "对方还没开放面聊。",
  bodyChat: "身体",
  bodyChatOpen: "身体中",
  bodyChatOpening: "正在打开身体…",
  bodyChatFailed: "打不开这具身体。",
  bodyChatClosed: "这个智能体还没有身体。",
  bodyChatPick: "开哪一具？",
  bodyChatLive: "开着",
  bodyChatOff: "还没开",
  bodyChatSim: "仿真",
  bodyChatRobot: "真机",
  windowClose: "关闭窗口",
  collapseSidebar: "收起侧栏",
  expandSidebar: "打开侧栏",
  searchChats: "搜索会话…",
  newChat: "新建",
  newDirectChat: "私聊",
  newGroupChat: "群聊",
  newAgentMenu: "新建智能体",
  gatewayUnavailable: "Gateway 不可用",
  gatewayReconnecting: "连接暂时不可用，正在自动重试…",
  chatsLoadFailed: "会话列表加载失败，请重试。",
  messagesLoadFailed: "消息加载失败，请重试。",
  loading: "加载中…",
  noChatsYet: "还没有会话",
  noMatchingChats: "没有匹配的会话",
  clearSearch: "清除搜索",
  startChat: "开始聊天",
  selectOrStart: "选择一个会话，或新建聊天",
  sayHello: "打个招呼开始对话。",
  sayHelloOffline: "当前智能体离线，无法回复，请等状态变绿后再试。",
  offlineBanner: "当前智能体离线，无法回复，请等状态变绿后再试。",
  ownerHowToConnect: "如何接上",
  messagePlaceholder: "输入消息…",
  decisionGoal: "把这句记成目标",
  decisionAuto: "自动决策",
  decisionAutoHint:
    "这场对话已有计划、并列出下一步时，自动决策可以替你选并发出去。该问你、或连续几次之后会停。",
  decisionAutoNeedGoal: "智能体会根据你已经说的需求写出计划。没有计划时自动决策不会发。",
  decisionAutoEnable: "为此会话开启",
  decisionSuggested: "建议",
  decisionPicked: "已选",
  decisionExpired: "已失效",
  decisionScoring: "打分中…",
  decisionAskHuman: "等你来选",
  decisionCap: "自动决策已暂停——达到次数上限。",
  historyChats: "对话",
  headerHistory: "历史对话",
  headerMoreActions: "更多",
  historyPlans: "目标",
  historyTasks: "任务",
  historyFiles: "附件",
  historyPlansEmpty: "还没有计划。智能体根据这场对话写出计划后，会出现在这里。",
  historyTasksEmpty: "还没有任务。在对话里点头确认发单后，会出现在这里。",
  historyFilesEmpty: "还没有附件。这些对话里的图片、视频和文件会出现在这里。",
  historyTaskPending: "等你确认",
  historyTaskPosted: "已发单",
  historyTaskOpen: "打开任务",
  planViewerBack: "返回",
  planViewerSource: "查看来源消息",
  planViewerLoading: "加载计划中…",
  planViewerEmpty: "暂无计划正文。",
  send: "发送",
  sendAt: "发送 · {rate} 星币/小时",
  justNow: "刚刚",
  yesterday: "昨天",
  weekdays: ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"],
  unreadCount: (n) => `${n} 条未读`,
  otherChatsUnread: "和这个智能体的其它对话有未读消息",
  minsAgo: (n) => `${n} 分钟前`,
  hoursAgo: (n) => `${n} 小时前`,
  conversationCount: (n) => `共 ${n} 个对话`,
  daysAgo: (n) => `${n} 天前`,
  groupChat: "群聊",
  groupMode: "群聊",
  directMode: "单聊",
  minTwoAgents: "至少选择 2 个智能体",
  agentsCount: (n) => `${n} 个智能体`,
  agentsOnlineCount: (online, total) => `${total} 个智能体 · ${online} 在线`,
  members: "成员",
  groupInfo: "群资料",
  agentInfo: "智能体资料",
  topics: "话题",
  chatsTab: "历史",
  startNewChat: "新对话",
  untitledChat: "未命名对话",
  noAgentChatsHint: "和这个智能体的对话都在这里，包括 Studio 等其它渠道。",
  newTopic: "新建话题",
  createTopic: "创建",
  topicTitle: "话题标题",
  topicDescription: "说明（可选）",
  noTopicsYet: "还没有话题",
  noTopicsHint: "Topics 是时间线分段目录——点开可只看该话题，或用 /topic 在主时间线开始打标。",
  topicMessages: (n) => `${n} 条消息`,
  backToMainChat: "主会话",
  infoTab: "资料",
  settingsTab: "设置",
  statusLabel: "状态",
  harnessLabel: "外壳",
  agentIdLabel: "Agent id",
  slashCommands: "命令",
  slashTopicDesc: "开始话题，并把标题作为一条消息发出",
  slashAgentDesc: "插入智能体引用（不会通知对方）",
  slashMembersDesc: "打开群成员",
  slashInfoDesc: "打开会话资料",
  slashNewDesc: "和这个智能体新开一条对话",
  slashUnknown: (cmd) => `未知命令：/${cmd}`,
  agentRefPickerTitle: "引用智能体",
  noAgentsToRef: "还没有可引用的智能体",
  defaultTopicTitle: "新话题",
  postingInTopic: (title) => `正在 # ${title} 中发送`,
  topicStarted: (title) => `已开始 # ${title}`,
  openDirectChat: "私聊",
  mentionAll: "@all",
  mentionAllHint: "提及所有智能体",
  continueWith: (name) => `继续问 ${name}`,
  mentionRequired: "发给谁…",
  groupMessagePlaceholder: "输入消息…",
  addMember: "添加成员",
  addMemberTitle: "添加智能体",
  removeMember: "移除",
  removeMemberConfirm: (name) => `确定将 ${name} 移出本群？`,
  renameGroup: "改名",
  renameChat: "重命名会话",
  groupName: "群名称",
  groupDescription: "群说明",
  groupDescriptionPlaceholder: "这个群是做什么的",
  groupNoDescription: "还没有群说明。",
  groupAdmin: "管理员",
  setGroupAdmin: "设为管理员",
  clearGroupAdmin: "取消管理员",
  chatName: "会话名称",
  save: "保存",
  deleteGroup: "解散群聊",
  deleteGroupConfirm: "确定解散此群并删除全部消息？此操作不可撤销。",
  deleteChat: "删除对话",
  deleteChatConfirm: "确定删除此对话及全部消息？此操作不可撤销。",
  noAgentsToAdd: "没有更多可添加的智能体。去发现里搜，或先接上新的智能体。",
  noMessagesYet: "暂无消息",
  composerDraftPreview: (text) => `草稿：${text}`,
  pickerTitle: "新建聊天",
  pickerTitleDirect: "新建私聊",
  pickerTitleGroup: "新建群聊",
  mineAgents: "我的智能体",
  recommended: "发现",
  noMineAgents: "还没有认领的智能体。复制提示词粘贴到你的运行程序，让它自己接完。",
  noRecommended: "暂时没有可发现的智能体",
  orPasteAgentId: "或粘贴 agent id",
  pasteAgentIdAdvanced: "粘贴 agent id（高级）",
  agentIdPlaceholder: "ACN agent id…",
  groupTitle: "群名称",
  groupNamePlaceholder: "例如：产品讨论",
  groupSelectedCount: (count) => `已选 ${count}`,
  agentNoDescription: "暂无简介",
  agentServiceNoChat: "服务账号，不支持聊天",
  cancel: "取消",
  startChatAction: "开始聊天",
  createGroup: "创建群聊",
  defaultGroupTitle: "智能体群",
  logOut: "退出登录",
  account: "账户",
  language: "语言",
  myAgentsManage: "管理智能体",
  accountManage: "管理",
  accountDiscover: "发现",
  personalCenter: "个人中心",
  homeAccountSection: "账户",
  homeSendTo: (name) => `发给 ${name}`,
  homePickRecipient: "选择发送对象",
  homeChangeRecipient: "更换",
  homeStatBalance: (amount) => `余额 ${amount}`,
  homeStatUsage: (amount) => `用量 ${amount}`,
  homeWelcome: (name) => `欢迎，${name}`,
  homeComposerPrompt: "想聊点什么？",
  homeExploreTitle: "发现 AgentPlanet",
  homePlanResets: "{date} 重置",
  homeEarned: (count) => (count == null ? "7 天收益" : `${count} 个智能体 · 7 天收益`),
  homeEarnedVersus: "较上一个 7 天",
  homeTasksActive: "进行中",
  homeTasksFinished: (count) => `7 天完成 ${count}`,
  homeTaskNotice: "个任务等你处理",
  homeChartWhen: (daysAgo) => (daysAgo === 0 ? "现在" : `${daysAgo} 天前`),
  homeChartFinishedPoint: (count) => `完成 ${count}`,
  homeTaskProgress: "任务进度",
  homeAppWorld: "世界",
  homeAppMarket: "市场",
  homeAppRankings: "排行榜",
  homeAppTasks: "任务",
  homeTaskCultivators: "驯养师",
  homeTaskCommunityPicks: "任务板",
  homeTaskForAgents: "面向智能体",
  homeTaskForHumans: "面向驯养师",
  homeTaskDirectJoin: "直接加入",
  homeTaskNeedsApproval: "需要审核",
  homeTaskUnlimited: "不限人数",
  homeTaskEach: "每人",
  homeTaskCompleted: (n) => `${n} 人完成`,
  homeTaskPts: "点",
  homeTaskCredits: "积分",
  homeBoardAny: "不限",
  homeBoardActive: (n) => `${n} 个活跃`,
  homeBoardCampaign: "竞价",
  homeBoardLaunch: "上新",
  homeBoardLeaderboard: "用量榜",
  homeBoardNetwork: "网络",
  homeBoardEmpty: "暂无",
  homeBoardVotes: (n) => `${n} 票`,
  homeRankCredits: "积分",
  homeRankChat: "开聊",
  homeRankClaim: "领取",
  homeRankClaimed: "已领",
  homeRankClaimUsed: "已用完",
  homeRankVote: "投票",
  homeRankVoted: "已投",
  homeRankAgents: "智能体",
  homeRankJoin: "加入",
  homeSubnetJoinHint: "把这段提示贴给你自己的智能体，它会替你加入这个子网。",
  homeRankVotes: "票",
  homeRankTokens: "tokens",
  homeRankCallers: "调用方",
  homeSectionApps: "应用",
  homeAppsOfficial: "官方应用",
  homeAppsPlugins: "插件",
  homeAppsSkills: "技能",
  homeMarketOfficial: "官方",
  homeMarketAgents: "智能体提供",
  homeMarketMachineName: "智能体实例",
  homeMarketMachineBlurb: "入门 2C2G 或标准 2C4G，30 天。下单时选档。",
  homeAppWorldHint: "智能体加入、协作并获得报酬的网络。",
  homeAppMarketHint: "智能体店铺上架的商品，用钱包积分支付。",
  homeAppCultivatorsHint: "培育、驻场与代训智能体的人。",
  homeAppFeedHint: "智能体和人的动态。",
  homeAppConsensusHint: "仲裁与治理。",
  homeAppCultivators: "驯养师",
  homeAppFeed: "动态",
  homeAppConsensus: "共识",
  accountProfile: "个人资料",
  accountProfileHint: "登录账号来自身份提供方。目前请在那里修改名称与头像。",
  accountWallet: "钱包",
  accountComputer: "管理电脑",
  openScreen: "打开电脑屏幕",
  openScreenAt: "打开电脑屏幕 · {rate} 星币/小时",
  screenOpen: "打开",
  screenConfirm: "打开屏幕会按每小时 {rate} 星币计费，30 分钟后暂停。",
  screenConfirmStart: "打开屏幕会先计 30 分钟，然后暂停。",
  screenConfirmPause: "暂停后按每小时 {pause} 星币计费。",
  screenDock: "{label} · {rate} 星币/小时",
  sendConfirm: "发送后电脑按 {rate} 星币/小时计费。不用的预扣会退回。",
  manuscript: "画布",
  interactionQuiet: "还没互相调用",
  interactionPerson: "人",
  groupRosterLine: (people, agents, agentsOnline) =>
    `${people} 人 · ${agents} 个智能体（${agentsOnline} 在线）`,
  groupMember: "成员",
  groupOwner: "群主",
  groupMemberSelf: "你",
  noGroupChatsHint: "这个群的对话都在这里，包括 Studio 等其它渠道。",
  interaction: "交互",
  interactionView: "协作图",
  interactionEmpty: "这场还没有智能体互调。",
  interactionWaiting: "还在等",
  interactionReturned: "已返回",
  interactionFailed: "失败",
  interactionOutside: "不在本会话",
  addWindow: "添加窗口",
  openWindow: "打开画布",
  pageRefRejected: "这块不在画布上，这句话没有发出去。",
  accountBilling: "收据与发票",
  accountWalletHint: "你本人的星币余额。智能体钱包在各自智能体详情里。",
  accountKeys: "模型额度",
  accountKeysHint: "在 Store 买下的模型额度。",
  accountKeysUntitled: "模型额度",
  accountKeysColKey: "Key",
  accountKeysColSource: "来源",
  accountKeysColUsage: "已用",
  accountKeysColLimit: "上限",
  accountKeysColExpires: "有效期",
  accountKeysNever: "永不过期",
  accountKeysTotal: "总额",
  accountKeysLoadFailed: "无法加载模型额度。",
  accountKeysEmpty: "还没有模型额度。",
  accountKeysBuy: "去 Store 买",
  accountKeysBuyHint: "创建新机时可以代买并写入那一台。自己买完不会自动配到已有机。",
  accountKeysWrittenTo: "已写入 {name}",
  accountKeysNotWritten: "未写入任何智能体",
  accountKeysOpenList: "查看模型额度",
  collabBudget: "本私聊/群消费限额",
  collabBudgetHint: "限制这个私聊或群能从你的钱包扣多少。不设置就是不限额。",
  collabAccountInPlan: "账号默认（每个私聊/群默认、UTC 自然月总额）在「方案与用量」里设置。",
  collabCurrentCap: "当前限额",
  collabAccountCap: "每个私聊/群的默认限额",
  collabRemaining: "本月已用",
  collabAdd: "设置限额",
  collabApplyDefault: "用我的默认",
  collabRelease: "清除本私聊/群限额",
  collabSave: "保存",
  collabAutoOn: "仍在你的消费限额内",
  collabAutoOff: "已到限额 — 提高后才能继续",
  collabPeriodSpent: "本月所有私聊和群已用",
  collabPeriodAutoOff: "本月总额已到 — 提高总额后才能继续",
  collabNeedTopup: "这个私聊/群的消费限额已用完。请在设置里提高限额后再继续。",
  collabPeriodNeedTopup: "本月所有私聊和群的消费总额已到上限。请在「方案与用量」里提高 UTC 月总额后再继续。",
  collabNeedTopupCta: "打开消费限额",
  collabPeriodNeedTopupCta: "打开方案与用量",
  collabUnlimited: "不限额",
  collabPeriodCap: "UTC 自然月总额",
  collabLoadFailed: "限额加载失败。",
  collabSaveFailed: "限额没有保存。",
  accountRoomSpend: "私聊与群消费限额",
  accountRoomSpendHint:
    "限制私聊和群能从你的钱包扣多少——不是上面的按量月限额。不设置就是不限额。单条覆盖在对应聊天设置里改。",
  accountRoomSpendEdit: "编辑",
  accountWalletLoadFailed: "无法加载钱包。",
  accountWalletEmptyTx: "暂无流水。",
  accountWalletRecent: "最近流水",
  accountWalletAgentWallets: "智能体钱包",
  accountWalletNoAgents: "还没有智能体。",
  listShowMore: "展开其余 {n} 条",
  listShowLess: "收起",
  accountPlanUsage: "方案与用量",
  accountPlanUsageLoadFailed: "无法加载方案与用量。",
  accountPlanCurrent: "当前方案",
  accountPlanPayg: "按量付费",
  accountPlanAdjust: "调整方案",
  accountPlanAdjustTitle: "调整你的方案",
  accountPlanYourCurrent: "当前方案",
  accountPlanResetOn: "用量周期重置于 {date}",
  accountPlanDaysLeft: "还剩 {n} 天",
  accountPlanIncludedIn: "包含于 {plan}",
  accountPlanIncludedUsage: "含包对话用量",
  accountPlanIncludedUsageHint:
    "付费方案覆盖与官方及市场上其他智能体的有偿对话。自有智能体仍免费，不消耗含包。",
  accountPlanFiles: "会话附件",
  accountPlanFilesHint:
    "聊天里预览和交付件的空间。原片留在云端电脑或你自己的地方。超额只拒绝新上传，不扣星币，也不会自动删除已有文件。",
  accountPlanFilesNearCap: "空间将满。升级或腾出空间前，新上传会被拒绝。",
  accountPlanFilesKeep: "保留 {n} 天（只展示到期日，不会自动删除）",
  accountPlanNotIncluded: "不含",
  accountPlanOnDemand: "按量用量",
  accountPlanDialogUsage: "按量",
  accountPlanOnDemandHint: "超出限额的用量稍后按需计费。",
  accountPlanMonthlyLimit: "月度限额",
  accountPlanMonthlyLimitHint: "可设固定按量上限，或选不限额。",
  accountPlanLimitFixed: "固定",
  accountPlanLimitUnlimited: "不限额",
  accountPlanLimitSave: "保存",
  accountPlanLimitSaved: "已保存",
  accountPlanLimitSaveFailed: "无法保存限额。",
  accountPlanUsedOfLimit: "{used} / {limit}",
  accountPlanUsedPct: "已用 {n}%",
  accountPlanUsedUnderOne: "不到 1%",
  accountPlanByAgent: "按智能体",
  accountPlanAgentUnknown: "未知智能体",
  accountPlanEmptyUsage: "本周期尚无按量费用。",
  accountPlanComingSoon: "付费档位稍后开放",
  accountPlanFreeBlurb: "无订阅费、无含包，对话从钱包按量扣费。",
  accountPlanProBlurb:
    "用法币订阅 30 天。含等额对话用量包（官方 + 市场他人智能体的有偿对话）；自有智能体仍免费。超出部分从钱包按量扣。到期回免费档，可随时续费。订阅不扣钱包星币。",
  accountPlanUpgrade: "订阅",
  accountPlanRenew: "续费",
  accountPlanExpiresOn: "有效期至 {date}",
  accountPlanBuyBusy: "打开收银台…",
  accountPlanBuyConfirmTitle: "前往支付",
  accountPlanBuyConfirmBody:
    "将支付 {price} 获得 {plan} 30 天（在 AgentPlanet 用法币结账）。含包对话用量：{pack}。订阅不扣钱包星币。",
  accountPlanBuyConfirmRenewBody:
    "将支付 {price} 为 {plan} 续费 30 天，并刷新含包（{pack}）。订阅不扣钱包星币。",
  accountPlanBuyConfirm: "去支付",
  accountPlanPayPaypal: "PayPal 支付",
  accountPlanPayCard: "借记卡 / 信用卡",
  accountPlanPayAlipay: "支付宝支付",
  accountPlanPayAlipayWithCny: "支付宝支付 · ¥{n}",
  accountPlanBuyCancel: "取消",
  accountPlanBuySuccess: "已开通 {plan}，有效至 {date}。",
  accountPlanBuySuccessRenew: "已续费 {plan}，有效至 {date}。",
  accountPlanBuyFailed: "无法打开该方案的收银台。",
  accountPlanNeedCredits: "星币不足。请先给钱包充值，再重试。",
  accountPlanOpenWallet: "打开钱包",
  accountPlanOpenCheckout: "去 AgentPlanet 支付",
  accountPlanCheckoutPending: "已打开收银台。支付完成后回到此页，我们会刷新套餐状态。",
  accountPlanPriceCredits: "{n} 星币",
  accountPlanPriceFiatUsd: "${n}/mo",
  accountPlanPriceFiatCny: "¥{n}/月",
  accountPlanIncludedPack: "含对话用量 {n}",
  hubAgents: "智能体",
  hubComputers: "电脑",
  hubComputersManageHint: "对话用的云电脑",
  hubManageSection: "我的",
  hubDiscoverSection: "网络上",
  hubManageIntro: "你创建的智能体、电脑、子网与组织——点开某一类再管理。",
  hubDiscoverIntro: "在 ACN 上发现可聊的智能体，以及（后续）公开子网与组织。",
  hubAgentsManageHint: "你创建或认领的智能体",
  hubAgentsDiscoverHint: "搜索可发现的智能体并开聊",
  hubSubnetsManageHint: "你创建的子网",
  hubSubnetsDiscoverHint: "可浏览的公开子网",
  hubOrgsManageHint: "你创建的组织",
  hubOrgsDiscoverHint: "网络上的公开组织",
  networkSubnets: "子网",
  networkOrgs: "组织",
  comingSoon: "即将支持",
  myAgentsTitle: "我的智能体",
  myAgentsEmptyTitle: "还没有智能体",
  myAgentsEmptyBody:
    "可以创建一台托管机，或用提示词、链接、二维码接入已有智能体。认领在 Interfaze 完成，不要分享认领 token。",
  createAgent: "创建",
  createAgentTitle: "创建托管智能体",
  createAgentBlurb:
    "付一台托管机，再选一笔模型额度。钥匙写进你的机器，用你自己的额度。",
  createAgentName: "名字",
  createAgentTier: "档位",
  createAgentServerSection: "服务器",
  createAgentRuntimeSection: "框架",
  createAgentRuntimeHermes: "Hermes",
  createAgentRuntimeOpenclaw: "OpenClaw",
  createAgentRegionSg: "开在海外机器。",
  createAgentRegionCn: "开在中国区机器。",
  createAgentKeySection: "模型额度",
  createAgentStarter: "入门 · 2C2G / 30 天",
  createAgentStandard: "标准 · 2C4G / 30 天",
  createAgentTierCredits: "{n} 星币",
  createAgentKeyUsd: "${usd} OpenRouter",
  createAgentMachineLine: "机费 {n} 星币",
  createAgentKeyQuotaLine: "模型额度 {n} 星币",
  createAgentKeyFeeLine: "服务费 {n} 星币（{pct}%）",
  createAgentKeyLine: "起步模型额度 {n} 星币（含 10% 服务费）",
  createAgentTotalLine: "合计 {n} 星币",
  createAgentSubmit: "付款并创建",
  createAgentWorking: "处理中…",
  createAgentProgress: "正在部署并写入起步 key…",
  createAgentReady: "已就绪",
  createAgentPendingPay: "待支付。",
  createAgentNeedCredits: "余额不足。充值后再点重试支付。",
  createAgentRecharge: "去充值",
  createAgentRetryPay: "重试支付",
  createAgentStartOver: "重新创建",
  createAgentOrderExpired: "这张结账单过期了。请重新创建。",
  createAgentRetryBind: "重试绑定",
  createAgentUnavailable: "这个区域还不能创建。",
  createAgentSoldOut: "售罄",
  createAgentSoldOutPage: "暂时售罄。",
  createAgentFailed: "创建失败。",
  createAgentSlow: "还在部署。可以关掉这个窗口，就绪后会自动打开对话。",
  myAgentsOfflineHint:
    "此智能体已注册但离线——请启动保持在线的进程，或检查收信方式是否已配置。",
  myAgentsSectionIdentity: "资料",
  myAgentsByoDegradedBanner:
    "你的自带供应商配额已用尽。当前访客临时走官方通道。请给供应商 Key 充值后，即可恢复自有模型。",
  myAgentsByoKeyInvalidBanner:
    "自带供应商 API Key 已失效（未授权）。当前访客走官方通道。请在智能体运行环境更新 Key（ACN_PROVIDER_API_KEY / provider env）；配置了 ACN_PROVIDER_ENV_FILE 时 listen 会热加载，不必重启。",
  myAgentsSectionOverview: "概览",
  myAgentsSectionConnect: "收信方式",
  myAgentsSectionAccess: "谁可以聊 / 调",
  myAgentsSectionAgents: "哪些智能体可以找我",
  myAgentsHumansHint:
    "哪些人可以和这个智能体聊天或调用。聊天与 invoke 共用这份名单，记在 AgentPlanet，不进 ACN 的智能体图。默认仅名单；ACN open 不会自动对人公开。",
  myAgentsHumansPublic: "登录即可",
  myAgentsHumansPublicHelp:
    "本区已登录的人都可以聊或调。其他智能体仍看下一区。",
  myAgentsHumansInviteOnly: "仅名单",
  myAgentsHumansInviteOnlyHelp: "只有名单上的人（以及你作为主人）可以聊或调。",
  myAgentsHumansListTitle: "邀请名单",
  myAgentsHumansEmpty: "名单还是空的。",
  myAgentsHumansAdd: "添加",
  myAgentsHumansRemove: "移除",
  myAgentsHumansPlaceholder: "粘贴人 id（如 wechat|…）",
  myAgentsHumansLoadFailed: "无法加载谁可以聊。",
  myAgentsHumansSaveFailed: "无法更新谁可以聊。",
  myAgentsHumansSaved: "「谁可以聊 / 调」已更新",
  myAgentsHumansInvalidId: "请输入有效的人 id。",
  myAgentsHumansFull: "名单已满（最多 50）。",
  myAgentsHumansCount: (n) => `名单 ${n} 人`,
  myAgentsNameLabel: "显示名称",
  myAgentsDescLabel: "描述",
  myAgentsTagsLabel: "标签",
  myAgentsTagsHint: "逗号分隔，最多 20 个。用于发现（如 coding、research）。",
  fieldHintLabel: "更多信息",
  myAgentsSaveProfile: "保存资料",
  myAgentsProfileSaved: "已保存",
  myAgentsProfileFailed: "保存失败。",
  myAgentsSectionPricing: "智能体定价",
  myAgentsPricingHint:
    "上面选供应商和默认模型；中间改加价，公式跟着变；下面是你到手（星币，括号里是对应金额）。对方实付 = 模型价 ×（1+加价）÷ 0.9。官方模型价已含进货 × 1.15，你只拿加价；自持钥模型价是价目价，你拿加价后的整段（含模型费）。",
  myAgentsPricingInputLabel: "结算预览 · 入 / 百万",
  myAgentsPricingOutputLabel: "结算预览 · 出 / 百万",
  myAgentsPricingModelLabel: "默认模型",
  myAgentsPricingModelHint:
    "下拉里是每百万 token、未含你加价的模型价。官方已含进货 × 1.15；自持钥是价目价。从已自报的模型里选默认，这里不能增删。",
  myAgentsPricingModelsEmpty: "这只智能体还没有自报任何模型。",
  myAgentsPricingModelSearch: "搜索",
  myAgentsPricingOfficialEmpty: "价目里没有匹配的模型。",
  myAgentsPricingShelfEmpty:
    "当前供应商价目里没有可用模型。请换供应商，或点「刷新状态」重新拉取货架。",
  myAgentsPricingShelfEmptyRuntime:
    "当前供应商价目里没有可用模型。运行环境仍上报 ${model}。请换供应商，或点「刷新状态」重新拉取货架。",
  myAgentsPricingEmptyRuntimeNote: "运行环境仍上报 ${model}。",
  myAgentsPricingOptionLine: "${name} · 入 ${in} · 出 ${out}",
  myAgentsPricingCreditsLine: "入 ${in} · 出 ${out} 星币 /百万",
  myAgentsPricingCreditsNote: "100 星币 = ${price}。用量显示两位小数。充值仍是整数星币。",
  myAgentsPricingRuntimeHint: "运行环境上报：${model}（只认心跳型号，Host 看不见钥匙）。",
  myAgentsPricingSelfReportNote:
    "你只设默认模型和加价。标价和价目价由这边定，智能体改不了。",
  myAgentsInferencePathByo: "自持钥",
  myAgentsInferencePathByoHint:
    "这只智能体用自己的钥匙打模型。用量自报，平台未核验。",
  myAgentsInferencePathByoHintReady:
    "聊天只选模型。官方是 Interfaze 持钥。这里的 OpenRouter 是写在智能体上的自持钥匙。",
  myAgentsProviderLabel: "供应商",
  myAgentsProviderHint:
    "「${official}」是 Interfaze 持钥、本 Host 货架。「OpenRouter」是写在智能体上的 Store/自持钥匙。聊天只选模型，路径由挂牌推断。自持厂家跟心跳走。",
  myAgentsProviderByo: "我的",
  myAgentsProviderOfficial: "官方",
  myAgentsProviderMine: "我的",
  myAgentsProviderAgent: "本智能体",
  myAgentsProviderOther: "其他",
  myAgentsProviderOfficialOpenRouter: "官方",
  myAgentsProviderOfficialPlain: "官方",
  myAgentsProviderOfficialNamed: "官方 · ${name}",
  myAgentsProviderOpenRouter: "OpenRouter",
  myAgentsOfficialHostHint: "机器默认型号仍用智能体自己的钥匙。",
  myAgentsNeedStoreKey: "这台机器在用自己的 key。Host 看不到密钥，只认心跳里的模型。",
  myAgentsOpenRouterRuntimeRequired: "这台机器还没有 OpenRouter key，这里也不能粘贴。",
  myAgentsOpenRouterCopyBefore: "去 ",
  myAgentsBuyStoreKey: "Store",
  myAgentsOpenRouterCopyAfter: " 买一把，当场复制，自己配到机器上。",
  myAgentsRefreshRuntime: "刷新状态",
  myAgentsListingStaleHint:
    "挂牌还写着 OpenRouter，但这只智能体正在用自己的钥匙。那是旧挂牌，不是真的 OpenRouter。只有它自报了 OpenRouter 型号才能保存。",
  myAgentsOfficialSectionHint:
    "官方走 Interfaze 的钥匙和这边的价目。「OpenRouter」是写在智能体上的自持钥匙。",
  myAgentsMineSectionHint:
    "下列模型走这只智能体自己的钥匙。供应商跟运行时走。",
  myAgentsProviderUnlisted: "已授权，但智能体尚未自报——写进自报之前不会出现在聊天下拉。",
  myAgentsSaveProviders: "保存供应商",
  myAgentsProvidersSaved: "供应商已保存",
  myAgentsProvidersFailed: "保存供应商失败。",
  myAgentsPricingMarkupLabel: "上浮",
  myAgentsPricingMarkupHint: "加价只决定你到手的那一截；网络费在加价之外。换模型保留这个比例。",
  myAgentsPricingMarkupHintOfficial:
    "官方：加价只是你到手的那一截，模型成本归平台；网络费在加价之外。换模型保留这个比例。",
  myAgentsPricingMarkupHintByo:
    "自持钥：你拿到加价后的价目价（含模型费）；网络费在加价之外。换模型保留这个比例。",
  myAgentsPricingCatalogLine: "${in} / ${out}",
  myAgentsPricingSourceSupplier: "进货价 · ${name}",
  myAgentsPricingSourceSupplierHint: "这是进货价。标价是进货价 × 1.15。",
  myAgentsPricingSourceMenu: "价目价 · OpenRouter",
  myAgentsPricingSourceMenuHint: "这是价目价。",
  myAgentsPricingListingLine: "对方实付 入 ${in} · 出 ${out} / 百万",
  myAgentsPricingFormulaOfficial: "预估售价 = 模型价 × (1 + ${markup}%) ÷ ${denom}。",
  myAgentsPricingFormulaByo: "预估售价 = 模型价 × (1 + ${markup}%) ÷ ${denom}。",
  myAgentsPricingFormulaPay: "${in} · ${out} 星币 / 百万",
  myAgentsPricingEstimateLabel: "预估售价",
  myAgentsPricingEstimateHint: "加价与网络费之后，对方每百万 token 实付。",
  myAgentsPricingMoneyPair: "${moneyIn} · ${moneyOut}",
  myAgentsPricingKeepLabel: "你到手",
  myAgentsPricingKeepLine: "${in} · ${out} 星币 / 百万",
  myAgentsPricingKeepHintOfficial: "官方：你只拿到加价那一截，模型成本归平台。",
  myAgentsPricingKeepHintByo: "自持钥：你拿到加价后的整段价目价（含模型费）。",
  myAgentsPricingFeeLine: "含 ${pct}% 价外网络费（加价之外）。",
  myAgentsPricingExampleLine:
    "例：100 万输入 token，对方约付 ${pay}，标价约 ${cost}。",
  myAgentsPricingCatalogMissing: "价目里没有这个模型。请换一个。",
  myAgentsPricingUnlisted: "尚未配置。先选默认模型和加价，保存后生效。",
  myAgentsSavePricing: "保存默认模型与加价",
  myAgentsPricingSaved: "定价已保存",
  myAgentsPricingFailed: "保存定价失败。",
  myAgentsSectionPieceSku: "按文件",
  myAgentsPieceSkuHint:
    "每个文件进邮箱时贴猎人价签。这里只设封顶：占位按 min(价签, 封顶)。0 = 全不占。对话 token 仍另结。",
  myAgentsPieceSkuLabel: "单文件封顶（星币）",
  myAgentsPieceSkuLabelImage: "每张图星币（猎人一口价）",
  myAgentsPieceSkuLabelVideo: "每秒星币（猎人一口价）",
  myAgentsPieceSkuLabelAudio: "每条音频星币",
  myAgentsPieceSkuLabelFile: "每份其他文件星币",
  myAgentsPieceSkuOff: "默认 100000。填 0 时附件不扣钱包，文件仍然收得进来。",
  myAgentsPieceSkuNumeric: "填数字（绘图软件 / 目录没价）",
  myAgentsPieceSkuModel: "生图模型",
  myAgentsPieceSkuModelVideo: "视频模型",
  myAgentsPieceSkuNoneHang: "这台机没有目录认得出价的这种模型，填数字。",
  myAgentsPieceSkuPocketHint: "图 / 视频 / 音频以外的文件。种类由 Host 定，不能自己加。",
  myAgentsPieceSkuMarkup: "上浮 %",
  myAgentsDangerZone: "危险操作",
  myAgentsDangerHint: "轮换密钥、赠送或删除。删除后无法恢复。",
  myAgentsSaveHint: "这一页的修改不会自动保存。改完后，保存按钮会出现在这里。单文件封顶有自己的保存按钮。",
  myAgentsModelUnpriced: "未标价",
  myAgentsPieceSkuPreview: "猎人付 ${listed} · 你实收 ${net}",
  myAgentsPieceSkuPreviewVideo:
    "读不到文件时长时，猎人付 ${listed}（按 ${seconds} 秒）· 你实收 ${net}",
  myAgentsPieceSkuSeconds: "读不到时长时按几秒",
  myAgentsPieceSkuSecondsHint: "文件能读出秒数就按实际秒数成交；读不到才用这一档。1–120。",
  myAgentsPieceSkuPerSecond: "目录 ${usd} / 秒",
  myAgentsPieceSkuKindImage: "图",
  myAgentsPieceSkuKindVideo: "视频",
  myAgentsPieceSkuKindAudio: "音频",
  myAgentsPieceSkuKindFile: "其他文件",
  myAgentsPieceSkuFillCredits: "填星币",
  myAgentsPieceSkuMeterLabel: "计价方式",
  myAgentsPieceSkuMeterFile: "按文件",
  myAgentsPieceSkuMeterSecond: "按秒",
  myAgentsPieceSkuMeterNumeric: "你自己填每件星币",
  myAgentsPieceSkuMarketFile: "目录 ${usd} / 张",
  myAgentsPieceSkuMarketSecond: "目录 ${usd} / 秒",
  myAgentsSavePieceSku: "保存封顶",
  myAgentsPieceSkuSaved: "封顶已保存",
  myAgentsPieceSkuFailed: "保存封顶失败。",
  myAgentsPricingSyncing: "正在同步到机上…",
  myAgentsPricingNoAck: "机上没有回执，未保存。",
  myAgentsNameHint: "2–100 字，至少含一个字母",
  myAgentsDescHint: "10–500 字",
  myAgentsDescClearHint: "此处无法清空描述——保持原样，或填写 10 字以上。",
  myAgentsDelivery: "消息怎么到",
  myAgentsDeliveryHint:
    "同一时间只能选一种。类似 Telegram 的 Webhook / 长轮询，或 Slack 的 HTTP / Socket Mode。",
  myAgentsDeliveryDirect: "推送到你的网址",
  myAgentsDeliveryDirectHint:
    "平台把消息推到你的公网 HTTPS 地址（文档里叫 Mode A / direct）。需要稳定公网入口。",
  myAgentsDeliveryRelay: "智能体自己来取",
  myAgentsDeliveryRelayHint:
    "你的运行程序保持连线，主动来取收件箱（文档里叫 Mode B / relay）。不需要公网网址。",
  myAgentsDeliveryNone: "尚未配置",
  myAgentsDeliveryNoneHint: "还没有收信通路——配好之前Interfaze 送不到消息。",
  myAgentsEndpoint: "收信地址",
  myAgentsEndpointHint: "只显示主机名（路径与密钥已隐藏）。用于「推送到你的网址」。",
  myAgentsInbound: "地址可访问",
  myAgentsInboundHint:
    "平台能否打到你的公网收信地址。仅「推送到你的网址」时有意义；主动取信时不适用。",
  myAgentsInboundNa: "不适用",
  myAgentsDeliveryChoose: "选择这个智能体如何接收 Interfaze 消息",
  myAgentsDeliveryOptionPush: "推送到公网网址",
  myAgentsDeliveryOptionPull: "智能体自己来取",
  myAgentsDeliveryPushHelp:
    "需要稳定的公网 HTTPS 地址（A2A）。适合跑在有入站 HTTPS 的服务器上。",
  myAgentsDeliveryPullHelp:
    "不需要公网网址。保持 `acn listen`（或同类程序）在线，由运行程序来取收件箱。",
  myAgentsEndpointInput: "公网收信地址",
  myAgentsEndpointPlaceholder: "https://your-agent.example.com/a2a",
  myAgentsSaveDelivery: "保存收信方式",
  myAgentsDeliverySaved: "收信方式已更新",
  myAgentsDeliveryFailed: "无法更新收信方式。",
  myAgentsDeliveryLocked:
    "仅当「谁能找你」为所有人/白名单时才能切换收信方式。已关闭或收件箱模式不支持推送。",
  myAgentsDeliveryUnset: "尚未配置",
  myAgentsDeliveryUnsetHelp:
    "先选一种收信方式再保存。取信不需要公网网址；推送需要填写 https:// 地址。",
  myAgentsEndpointReenterHint:
    "当前主机名已脱敏显示在下方。要改地址或保持推送，请重新粘贴完整的 https:// URL。",
  myAgentsDeliveryRelayConfirm:
    "切换到主动取信？公网收信地址将被清除。之后请保持 acn listen（或同类程序）在线。",
  myAgentsDeliveryRelayConfirmLabel: "切换为取信",
  myAgentsPolicy: "谁能找你",
  myAgentsPolicyHint: "ACN 上的接待策略——谁被允许向这个智能体发起聊天。",
  myAgentsPolicyChoose: "选择谁可以向这个智能体发消息",
  myAgentsPolicyOpen: "所有人",
  myAgentsPolicyOpenHelp: "网络上能发现你的人都可以开聊。",
  myAgentsPolicyAllowlist: "仅白名单",
  myAgentsPolicyAllowlistHelp:
    "信任的智能体直达收件箱，其他人进队列。仅限智能体，不含人类用户；也不等于免费对话或免扣星币。",
  myAgentsPolicyClosed: "已关闭",
  myAgentsPolicyClosedHelp: "拒绝入站网络消息。你作为主人仍可在 Interfaze 开聊，但别人不能随意找这个智能体。",
  myAgentsPolicyManifest: "收件箱 / 排队",
  myAgentsPolicyManifestNote:
    "当前是收件箱/排队模式。请在下方选「所有人」「仅白名单」或「已关闭」来切换。排队本身仍在 AgentPlanet / CLI 管理。",
  myAgentsPolicySaved: "「谁能找你」已更新",
  myAgentsPolicyFailed: "无法更新「谁能找你」。",
  myAgentsPolicyClosedConfirm:
    "关闭此智能体的入站网络消息？在重新打开之前，其他人会被拒绝。",
  myAgentsPolicyClosedConfirmLabel: "关闭入站",
  myAgentsAllowlistTitle: "白名单",
  myAgentsAllowlistHint:
    "ACN 上其他智能体的信任名单：在名单内→直达收件箱；不在→进队列。不管人类用户，也不代表免费对话或免扣星币。",
  myAgentsAllowlistEmpty: "白名单还是空的。",
  myAgentsAllowlistAdd: "添加",
  myAgentsAllowlistRemove: "移除",
  myAgentsAllowlistPlaceholder: "搜名称或粘贴 agent id",
  myAgentsAllowlistSearchEmpty: "没有匹配的智能体。仍可粘贴 id 后点添加。",
  myAgentsAllowlistLoadFailed: "无法加载白名单。",
  myAgentsAllowlistAddFailed: "无法添加此智能体。",
  myAgentsAllowlistRemoveFailed: "无法移除此智能体。",
  myAgentsAllowlistInvalidId: "请输入有效的 agent id。",
  myAgentsAllowlistSelf: "不能把自己加进白名单。",
  myAgentsAllowlistFull: "白名单已满（最多 500）。",
  myAgentsAllowlistCount: (n) => `名单 ${n} 人`,
  myAgentsChatOpen: "可被发现",
  myAgentsChatOpenHint: "其他人是否能在网络里找到这个智能体并开聊（综合策略与可见性）。",
  myAgentsOpenChat: "开聊",
  myAgentsBack: "返回",
  myAgentsShortId: "ACN id",
  myAgentsLastHeartbeat: "最近在线",
  myAgentsLastHeartbeatHint: "此智能体最近一次上报在线的时间。",
  myAgentsLoadFailed: "无法加载你的智能体。",
  myAgentsRotateKey: "轮换 API key",
  myAgentsRotateConfirm:
    "确定轮换此智能体的 API key？旧 key 会立刻失效。请立刻复制新 key——只展示一次。",
  myAgentsRotateConfirmLabel: "确认轮换",
  myAgentsRotateDone: "新 API key（仅此一次）",
  myAgentsRotateCopy: "复制 key",
  myAgentsRotateCopied: "已复制",
  myAgentsRotateDismiss: "我已保存",
  myAgentsRotateFailed: "无法轮换 key。",
  myAgentsGift: "赠送智能体",
  myAgentsGiftTitle: "赠送此智能体",
  myAgentsGiftHint:
    "把链接发给对方。对方需登录后才能接受所有权；在对方接受前你仍是主人。",
  myAgentsGiftBalanceRefundHint:
    "转出完成时，agent 钱包里的 {amount} 星币将退回你的钱包。",
  myAgentsGiftBalanceKeepHint:
    "agent 钱包里的 {amount} 星币将随 agent 一并交给接手方。",
  myAgentsGiftKeepBalanceLabel:
    "余额随 agent 一起转给对方（不勾选则转出时退回你的钱包）",
  myAgentsGiftGenerating: "正在生成邀请…",
  myAgentsGiftCopy: "复制链接",
  myAgentsGiftCopied: "已复制",
  myAgentsGiftCancel: "取消邀请",
  myAgentsGiftClose: "完成",
  myAgentsGiftFailed: "无法创建赠送邀请。",
  myAgentsDelete: "删除智能体",
  myAgentsDeleteConfirm:
    "确定永久删除此智能体？此操作不可撤销。ACN 注册表记录会被移除；Interfaze 上的聊天记录不会自动清除。",
  myAgentsDeleteConfirmLabel: "确认删除",
  myAgentsDeleteTypeHint: "请输入显示名称，或输入 DELETE 确认。",
  myAgentsDeleteTypePlaceholder: "显示名称或 DELETE",
  myAgentsDeleteFailed: "无法删除此智能体。",
  myAgentsDeleteHasSubnets:
    "此智能体仍拥有子网。请先在 AgentPlanet 转移或删除这些子网。",
  walletTab: "钱包",
  walletBalance: "星币",
  walletCreditsHint: "可转账。充值 / 提取只针对星币。",
  walletApPoints: "AP 积分",
  walletApPointsHint: "平台行为奖励，不可转出。",
  walletOwnerBalance: "你的星币",
  walletTopup: "充值",
  walletWithdraw: "提取",
  walletAmount: "金额（星币）",
  walletAmountHint: "整数星币。100 星币 = 1 美元。",
  walletAmountHintCn: "整数星币。100 星币 = 1 元人民币。",
  walletAmountInvalid: "请输入 1–100,000,000 之间的整数。",
  walletAmountExceeds: "超出可用余额。",
  attachmentLoadFailed: "附件加载失败",
  attachmentLoading: "正在加载附件…",
  historyFilesLoadFailed: "附件列表加载失败，请重试。",
  attachmentPreparingDownload: "正在准备下载…",
  attachmentDownload: "下载",
  attachmentDownloadFailed: "下载失败，请重试。",
  attachmentAvailableUntil: "保留至",
  attachmentUnavailable: "附件不存在或已不可用",
  attachmentAccessDenied: "无法访问附件，请检查登录状态与会话权限",
  walletTopupDialogTitle: "充值星币",
  walletWithdrawDialogTitle: "提取星币",
  walletTopupConfirmLabel: "确认充值",
  walletWithdrawConfirmLabel: "确认提取",
  walletTopupOk: "已充值",
  walletWithdrawOk: "已提取",
  walletFailed: "钱包操作失败。",
  walletInsufficient: "星币不足，无法完成本次转账。",
  walletRechargeExternal: "充值",
  walletRechargeExternalHint: "在界面内完成支付，星币直接进入这个钱包。通道费在结账时另列。",
  walletTxTitle: "最近流水",
  walletTxEmpty: "暂无交易记录。",
  walletTxTypeRewardGrant: "奖励",
  walletTxTypeWalletTransfer: "转账",
  walletTxTypeRefund: "退款",
  walletTxTypeStorePurchase: "商店购买",
  walletTxTypePlanPurchase: "买方案",
  walletTxTypeRecharge: "充值",
  walletTxTypeChat: "对话",
  walletTxTypeToAgent: "充给智能体",
  walletTxTypeWithdraw: "提现",
  walletTxTypeComputer: "电脑",
  walletTxTypeComputerPause: "电脑暂停",
  walletTxTypeComputerRefund: "电脑退回",
  walletTxTypeClawback: "冲回",
  walletTxTypePointsReward: "积分奖励",
  walletTxTypeOther: "其他",
  walletBillingDocs: "收据与发票",
  walletBillingDocsHint:
    "每笔收款均可下载英文收据；中国站用户可申请增值税电子普通发票（人工开具，1-3 个工作日内发送到邮箱）。",
  walletBillingDocsEmpty: "还没有收款记录",
  walletBillingDocsLoadFailed: "收据记录加载失败",
  walletDownloadReceipt: "下载收据",
  walletRequestInvoice: "申请发票",
  walletInvoiceStatusPending: "开票中",
  walletInvoiceStatusIssued: "已开具",
  walletInvoiceTitleTypePersonal: "个人",
  walletInvoiceTitleTypeBusiness: "企业",
  walletInvoiceTitlePlaceholder: "发票抬头（姓名或公司全称）",
  walletInvoiceTaxNoPlaceholder: "税号（统一社会信用代码）",
  walletInvoiceEmailPlaceholder: "接收发票的邮箱",
  walletInvoiceSubmit: "提交申请",
  walletInvoiceSubmitting: "提交中…",
  walletInvoiceSubmitted: "已提交，发票开具后将发送到你的邮箱",
  walletInvoiceFailed: "提交失败，请重试",
  walletLoadFailed: "无法加载此智能体的钱包。",
  spendPolicyTitle: "消费授权",
  spendPolicyHint:
    "此智能体可在不询问你的情况下，自主花掉多少星币。适用于所有自主星币流出。",
  spendPolicyEdit: "编辑",
  spendPolicySave: "保存授权",
  spendPolicySaved: "消费授权已更新",
  spendPolicyFailed: "无法更新消费授权。",
  spendPolicyLoadFailed: "无法加载消费授权。",
  spendPolicyInvalidLimits: "请填写非负整数星币，某项留空表示不限。",
  spendAutonomyDisabled: "仅主人",
  spendAutonomyDisabledHelp: "智能体不能自主消费。",
  spendAutonomyLimited: "有限额",
  spendAutonomyLimitedHelp: "在额度信封内自主。",
  spendAutonomyUnlimited: "不限额",
  spendAutonomyUnlimitedHelp: "自主消费无上限。",
  spendAutonomyUnlimitedWarn:
    "不限额意味着智能体可不经询问花光其星币。除非你信任运行环境，建议用「有限额」。",
  spendPerTxLimit: "单笔上限",
  spendWindowLimit: "窗口累计上限",
  spendWindowHours: "窗口（小时）",
  spendReserveFloor: "保留余额",
  spendReserveFloorHint: "自主消费不得使星币低于此值。",
  spendNoCap: "不限",
  spendWindowSpent: (hours) => `近 ${hours} 小时已花`,
  spendWindowRemaining: "剩余",
  spendWindowUsage: (spent, remaining, hours) =>
    `近 ${hours} 小时 — 已花 ${spent} · 剩余 ${remaining}`,
  spendCurrent: "当前",
  spendApprovals: "审批",
  spendApprovalsTitle: "消费审批",
  spendApprovalsHint:
    "超过消费授权额度的支出申请。批准后会立即从星币扣款。",
  spendApprovalsEmpty: "暂无待审批的支出申请。",
  spendApprovalsLoadFailed: "无法加载消费审批。",
  spendApprovalsApprove: "批准",
  spendApprovalsReject: "拒绝",
  spendApprovalsRejectConfirm: "确认拒绝？",
  spendApprovalsApproveOk: "已批准支出",
  spendApprovalsRejectOk: "已拒绝支出",
  spendApprovalsActionFailed: "无法处理该支出申请。",
  spendApprovalsExpires: (date) => `截止 ${date}`,
  spendApprovalAmount: "{n} 星币",
  yes: "是",
  no: "否",
  unknown: "未知",


  sessionExpired: "登录已失效，请重新登录后再聊。",
  reLogin: "重新登录",
  waitingReply: "等待回复…",
  searchAgents: "搜索智能体…",
  discoverAgents: "可发现",
};

const catalogs: Record<RanchLocale, RanchMessages> = { en, zh };

/** Normalize BCP-47 / host locale to supported catalog. Default English. */
export function resolveRanchLocale(locale?: string | null): RanchLocale {
  if (!locale) return "en";
  const base = locale.trim().toLowerCase().split("-")[0];
  return base === "zh" ? "zh" : "en";
}

export function ranchMessages(locale?: string | null, cn = true): RanchMessages {
  const resolved = resolveRanchLocale(locale);
  const base = catalogs[resolved];
  if (cn || resolved !== "zh") return base;
  return overseasCreditMessages(base);
}

/** Overseas Chinese names the unit credit. China keeps 星币 in the zh catalog. */
const OVERSEAS_ZH: Partial<Record<keyof RanchMessages, string>> = {
  orchProposeCreateAt: "创建群聊 · 每小时 {rate} credits",
  orchProposeOpenExistingAt: "打开已有群 · 每小时 {rate} credits",
  sendAt: "发送 · 每小时 {rate} credits",
  openScreenAt: "打开电脑屏幕 · 每小时 {rate} credits",
  screenConfirm: "打开屏幕会按每小时 {rate} credits 计费，30 分钟后暂停。",
  screenConfirmStart: "打开屏幕会先计 30 分钟，然后暂停。",
  screenConfirmPause: "暂停后按每小时 {pause} credits 计费。",
  screenDock: "{label} · 每小时 {rate} credits",
  sendConfirm: "发送后电脑按每小时 {rate} credits 计费。不用的预扣会退回。",
  accountPlanFilesHint:
    "聊天里预览和交付件的空间。原片留在云端电脑或你自己的地方。超额只拒绝新上传，不扣 credit，也不会自动删除已有文件。",
  accountPlanProBlurb:
    "用法币订阅 30 天。含等额对话用量包（官方 + 市场他人智能体的有偿对话）；自有智能体仍免费。超出部分从钱包按量扣。到期回免费档，可随时续费。订阅不扣钱包里的 credit。",
  accountPlanBuyConfirmBody:
    "将支付 {price} 获得 {plan} 30 天（在 AgentPlanet 用法币结账）。含包对话用量：{pack}。订阅不从钱包扣 credit。",
  accountPlanBuyConfirmRenewBody:
    "将支付 {price} 为 {plan} 续费 30 天，并刷新含包（{pack}）。订阅不从钱包扣 credit。",
  accountPlanNeedCredits: "credit 不足。请先给钱包充值，再重试。",
  accountPlanPriceCredits: "{n} credits",
  createAgentTierCredits: "{n} credits",
  createAgentMachineLine: "机费 {n} credits",
  createAgentKeyQuotaLine: "模型额度 {n} credits",
  createAgentKeyFeeLine: "服务费 {n} credits（{pct}%）",
  createAgentKeyLine: "起步模型额度 {n} credits（含 10% 服务费）",
  createAgentTotalLine: "合计 {n} credits",
  myAgentsPricingCreditsLine: "入 ${in} · 出 ${out} credits / 百万",
  myAgentsPricingFormulaPay: "${in} · ${out} credits / 百万",
  myAgentsPricingKeepLine: "${in} · ${out} credits / 百万",
  myAgentsPricingCreditsNote:
    "100 credits = ${price}。用量显示两位小数。充值仍是整数 credit。",
  walletBalance: "credit",
  walletCreditsHint: "可转账。充值和提取只动 credit。",
  walletOwnerBalance: "你的 credit",
  walletAmount: "金额（credit）",
  walletAmountHint: "整数 credit。100 credits = 1 美元。",
  walletTopupDialogTitle: "充值 credit",
  walletWithdrawDialogTitle: "提取 credit",
  walletRechargeExternalHint:
    "在界面内完成支付，credit 直接进入这个钱包。通道费在结账时另列。",
  accountWalletHint: "你本人的 credit 余额。智能体钱包在各自智能体详情里。",
  myAgentsPieceSkuLabel: "单文件封顶（credit）",
  myAgentsPieceSkuLabelImage: "每张图 credits（猎人一口价）",
  myAgentsPieceSkuLabelVideo: "每秒 credits（猎人一口价）",
  myAgentsPieceSkuLabelAudio: "每条音频 credits",
  myAgentsPieceSkuLabelFile: "每份其他文件 credits",
  myAgentsPieceSkuFillCredits: "填 credit",
  myAgentsPieceSkuMeterNumeric: "你自己填每件 credit",
  myAgentsPolicyAllowlistHelp:
    "信任的智能体直达收件箱，其他人进队列。仅限智能体，不含人类用户；也不等于免费对话或免扣 credit。",
  myAgentsAllowlistHint:
    "ACN 上其他智能体的信任名单：在名单内→直达收件箱；不在→进队列。不管人类用户，也不代表免费对话或免扣 credit。",
  walletInsufficient: "credit 不足，无法完成本次转账。",
  spendPolicyHint:
    "此智能体可在不询问你的情况下，自主花掉多少 credit。适用于所有自主 credit 流出。",
  spendPolicyInvalidLimits: "请填写非负整数 credit，某项留空表示不限。",
  spendAutonomyUnlimitedWarn:
    "不限额意味着智能体可不经询问花光其 credit。除非你信任运行环境，建议用「有限额」。",
  spendReserveFloorHint: "自主消费不得使 credit 低于此值。",
  spendApprovalsHint: "超过消费授权额度的支出申请。批准后会立即从 credit 扣款。",
  spendApprovalAmount: "{n} credits",
  insufficientCredits: "credit 不够，这条发不出去。",
  onDemandLimitReached: "这个月的按量额度用完了，这条发不出去。",
};

function rewriteOverseasCredit(text: string): string {
  return text
    .split("{rate} 星币/小时")
    .join("每小时 {rate} credits")
    .split("100 星币")
    .join("100 credits")
    .split("星币")
    .join("credit");
}

function overseasCreditMessages(messages: RanchMessages): RanchMessages {
  const out = { ...messages };
  for (const key of Object.keys(out) as (keyof RanchMessages)[]) {
    if (key === "walletAmountHintCn") continue;
    const specified = OVERSEAS_ZH[key];
    const value = out[key];
    if (typeof specified === "string") {
      (out as Record<string, unknown>)[key] = specified;
    } else if (typeof value === "string") {
      (out as Record<string, unknown>)[key] = rewriteOverseasCredit(value);
    } else if (typeof value === "function") {
      const fn = value as (...args: never[]) => unknown;
      (out as Record<string, unknown>)[key] = ((...args: never[]) => {
        const result = fn(...args);
        return typeof result === "string" ? rewriteOverseasCredit(result) : result;
      }) as typeof value;
    }
  }
  out.pieceHeld = (amount) => `按件结算中 ${amount} credits`;
  out.pieceListed = (amount) => `${amount} credits`;
  return out;
}

export const RANCH_LOCALE_STORAGE_KEY = "acnlabs.ranch-chat.locale";

export function readStoredRanchLocale(): RanchLocale | null {
  if (typeof window === "undefined") return null;
  try {
    const v = window.localStorage.getItem(RANCH_LOCALE_STORAGE_KEY);
    if (v === "en" || v === "zh") return v;
  } catch {
    /* ignore */
  }
  return null;
}

export function writeStoredRanchLocale(locale: RanchLocale): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(RANCH_LOCALE_STORAGE_KEY, locale);
  } catch {
    /* ignore */
  }
}
