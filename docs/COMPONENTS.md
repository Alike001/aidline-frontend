# Components catalogue

Every file in `src/components/`. **Client** means the file starts with `'use client'`. Story links point at the Storybook story file when one exists.

| Component                           | Purpose                                     | Client | Story                                            |
| ----------------------------------- | ------------------------------------------- | ------ | ------------------------------------------------ |
| `ServiceWorkerRegister.tsx`         | Registers the service worker in the browser | yes    | —                                                |
| `admin/AdminVerifierTools.tsx`      | Admin panel to manage verifiers             | yes    | —                                                |
| `campaign/BackedMark.tsx`           | "You backed this" mark on a campaign        | yes    | —                                                |
| `campaign/CampaignCard.tsx`         | Card for the campaigns list                 | no     | [story](campaign/CampaignCard.stories.tsx)       |
| `campaign/CampaignCover.tsx`        | Campaign cover artwork                      | yes    | [story](campaign/CampaignCover.stories.tsx)      |
| `campaign/CreatorPanel.tsx`         | Creator actions (release, cancel)           | yes    | —                                                |
| `campaign/DeadlineLabel.tsx`        | Deadline / countdown label                  | yes    | —                                                |
| `campaign/DonatePanel.tsx`          | Donate form and pledge submit               | yes    | —                                                |
| `campaign/FundingBar.tsx`           | Goal / raised / released progress bar       | yes    | [story](campaign/FundingBar.stories.tsx)         |
| `campaign/MilestoneLedger.tsx`      | Milestone list and release state            | no     | [story](campaign/MilestoneLedger.stories.tsx)    |
| `campaign/OnChainProofPanel.tsx`    | On-chain proof links for a campaign         | no     | —                                                |
| `campaign/RecentDonations.tsx`      | Recent donations list                       | yes    | [story](campaign/RecentDonations.stories.tsx)    |
| `campaign/RefundPanel.tsx`          | Donor refund action                         | yes    | —                                                |
| `campaign/ReleaseFeed.tsx`          | Feed of milestone releases                  | no     | —                                                |
| `campaign/SponsorPool.tsx`          | Sponsor matching pool display               | no     | [story](campaign/SponsorPool.stories.tsx)        |
| `campaign/SponsorPoolPanel.tsx`     | Sponsor pool setup / return                 | yes    | —                                                |
| `campaign/TypographicCover.tsx`     | Text-only campaign cover                    | no     | —                                                |
| `campaign/VerificationStamp.tsx`    | Verifier stamp on evidence                  | no     | [story](campaign/VerificationStamp.stories.tsx)  |
| `campaign/VerifierPanel.tsx`        | Verifier actions (approve milestone)        | yes    | —                                                |
| `charts/DonationReleaseChart.tsx`   | Chart of donations and releases             | yes    | [story](charts/DonationReleaseChart.stories.tsx) |
| `forms/CreateCampaignForm.tsx`      | New campaign form                           | yes    | —                                                |
| `forms/VerifierApplicationForm.tsx` | Verifier application form                   | yes    | —                                                |
| `forms/VerifierBondPanel.tsx`       | Verifier bond deposit / withdraw            | yes    | [story](forms/VerifierBondPanel.stories.tsx)     |
| `i18n/I18nProvider.tsx`             | Language state, `useI18n()`                 | yes    | —                                                |
| `i18n/LanguageSwitcher.tsx`         | Language picker in the header               | yes    | [story](i18n/LanguageSwitcher.stories.tsx)       |
| `i18n/T.tsx`                        | `<T>` / `<TPlural>` for server copy         | yes    | —                                                |
| `layout/NavLinks.tsx`               | Header navigation links                     | yes    | —                                                |
| `layout/SiteFooter.tsx`             | Site footer                                 | no     | —                                                |
| `layout/SiteHeader.tsx`             | Site header shell                           | no     | —                                                |
| `layout/ThemeToggle.tsx`            | Light / dark toggle                         | yes    | [story](layout/ThemeToggle.stories.tsx)          |
| `layout/Wordmark.tsx`               | Aidline wordmark                            | no     | —                                                |
| `receipt/ShareReceipt.tsx`          | Shareable donation receipt                  | yes    | —                                                |
| `ui/Container.tsx`                  | Width container                             | no     | —                                                |
| `ui/CurrencyPicker.tsx`             | Fiat currency picker                        | yes    | —                                                |
| `ui/Notice.tsx`                     | Inline notice / callout                     | no     | —                                                |
| `ui/TxLink.tsx`                     | Link to a transaction on the explorer       | no     | —                                                |
| `ui/TxStatus.tsx`                   | Transaction status badge                    | yes    | —                                                |
| `verifier/VerifierQueue.tsx`        | Verifier work queue                         | yes    | [story](verifier/VerifierQueue.stories.tsx)      |
| `wallet/WalletButton.tsx`           | Connect / account menu                      | yes    | —                                                |
| `wallet/WalletProvider.tsx`         | Wallet kit session and signing              | yes    | —                                                |
| `wallet/WrongNetworkBanner.tsx`     | Wrong-network alert banner                  | yes    | —                                                |
