# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

### [2.13.7](https://github.com/bullhorn/dataloader-app/compare/v2.13.6...v2.13.7) (2026-12-22)


### Bug Fixes

* **Load:** Fixed "Data Loader CLI is Missing!" on Windows — the installer was missing the bundled Data Loader CLI (BH-103036)
* **Build:** Notarize with App Store Connect API key instead of Apple ID ([da7ce20](https://github.com/bullhorn/dataloader-app/commit/da7ce20a024e20ed2f98b12c8120f8caba475f5d))
* **Build:** Stage the CLI jar on Windows and fail the build when it is missing ([962aebb](https://github.com/bullhorn/dataloader-app/commit/962aebbb5a47a5dec33cbc17fb85d36bd75e69ee))

### [2.13.6](https://github.com/bullhorn/dataloader-app/compare/v2.13.4...v2.13.6) (2026-09-30)


### Features

* **Settings:** Added Frankfurt (CLS72) to the Data Center dropdown ([89843a0](https://github.com/bullhorn/dataloader-app/commit/89843a06a36c8c7e06d63a0ecfda79bec9ba5fc8))
* **Settings:** Removed retired data centers Asia Pacific (CLS60), Australia (CLS66), and Germany (CLS70) ([81cb309](https://github.com/bullhorn/dataloader-app/commit/81cb309))


### Bug Fixes

* **Build:** Bump CI to Node 22 for electron-builder 26.16.1 ([d0ec781](https://github.com/bullhorn/dataloader-app/commit/d0ec7818580feefa22b01e412d3352e25d12f8ad))
* **Build:** Upgrade electron-builder to 26.16.1 for macOS keychain signing fix ([6e09cb3](https://github.com/bullhorn/dataloader-app/commit/6e09cb3039ff37c07c254828e0340796e816c23d))
* **Load:** Allow mapping association fields without .id suffix in CSV headers ([b6f7ea8](https://github.com/bullhorn/dataloader-app/commit/b6f7ea8d7072d6180713ee467989afd6afe6b379))

### [2.13.4](https://github.com/bullhorn/dataloader-app/compare/v2.13.3...v2.13.4) (2025-09-08)

### [2.13.3](https://github.com/bullhorn/dataloader-app/compare/v2.13.2...v2.13.3) (2025-09-08)

### [2.13.2](https://github.com/bullhorn/dataloader-app/compare/v2.13.1...v2.13.2) (2025-09-04)

### [2.13.1](https://github.com/bullhorn/dataloader-app/compare/v2.13.0...v2.13.1) (2025-09-04)

## [2.13.0](https://github.com/bullhorn/dataloader-app/compare/v2.12.0...v2.13.0) (2025-07-23)


### Features

* **dataloader:** automated update from latest GitHub release ([#177](https://github.com/bullhorn/dataloader-app/issues/177)) ([54ac020](https://github.com/bullhorn/dataloader-app/commit/54ac020ebd8e7c3c4a5b81573c3cbdc8e29a3977))

## [2.12.0](https://github.com/bullhorn/dataloader-app/compare/v2.11.3...v2.12.0) (2024-11-26)


### Features

* **Entities:** Add PlacementCertification ([#176](https://github.com/bullhorn/dataloader-app/issues/176)) ([3f17a27](https://github.com/bullhorn/dataloader-app/commit/3f17a27c7f678c3bfe7f2d7748cb052e9e7bc69d))

### [2.11.3](https://github.com/bullhorn/dataloader-app/compare/v2.11.2...v2.11.3) (2024-05-17)


### Bug Fixes

* **Technical Error:** Fix for Windows Java disallowing stdout ([#170](https://github.com/bullhorn/dataloader-app/issues/170)) ([18ab468](https://github.com/bullhorn/dataloader-app/commit/18ab4682c49df774fbbd5e049d7ccf80f1934b6e))

### [2.11.2](https://github.com/bullhorn/dataloader-app/compare/v2.11.1...v2.11.2) (2024-04-26)


### Bug Fixes

* **Dependencies:** Updated to the latest Electron version ([5fd3bc0](https://github.com/bullhorn/dataloader-app/commit/5fd3bc064fee5a0563a3bc126005e373f36884dc))

### [2.11.1](https://github.com/bullhorn/dataloader-app/compare/v2.11.0...v2.11.1) (2024-01-12)


### Bug Fixes

* **WorkersCompensationRate:** Ensure privateLabel is included ([#169](https://github.com/bullhorn/dataloader-app/issues/169)) ([a4ad7f7](https://github.com/bullhorn/dataloader-app/commit/a4ad7f7a54efda43ec212ac3d1a804c974ac45eb))

## [2.11.0](https://github.com/bullhorn/dataloader-app/compare/v2.10.0...v2.11.0) (2024-01-10)


### Features

* **Entities:** Add branch entity ([#168](https://github.com/bullhorn/dataloader-app/issues/168)) ([db6e2a3](https://github.com/bullhorn/dataloader-app/commit/db6e2a3146095f8d20792e50d41ed3c86cd253b0))

## [2.10.0](https://github.com/bullhorn/dataloader-app/compare/v2.9.1...v2.10.0) (2023-11-09)


### Features

* **Entities:** Add WorkersCompensation and WorkersCompensationRate ([#163](https://github.com/bullhorn/dataloader-app/issues/163)) ([92b9750](https://github.com/bullhorn/dataloader-app/commit/92b975053c765d214780472dd57ebcca7d9067b4))

### [2.9.1](https://github.com/bullhorn/dataloader-app/compare/v2.9.0...v2.9.1) (2023-09-06)


### Bug Fixes

* **Login:** CLI update to follow redirects at login ([#162](https://github.com/bullhorn/dataloader-app/issues/162)) ([d59f7a3](https://github.com/bullhorn/dataloader-app/commit/d59f7a3d2981569d1207e16c76fb99ec87f71721))

## [2.9.0](https://github.com/bullhorn/dataloader-app/compare/v2.8.0...v2.9.0) (2023-08-25)


### Features

* **Entities:** Add PersonCustomObjects 26-35 ([#161](https://github.com/bullhorn/dataloader-app/issues/161)) ([e3c19c0](https://github.com/bullhorn/dataloader-app/commit/e3c19c017090c7313048c18920ded0f81045b1e4))

## [2.8.0](https://github.com/bullhorn/dataloader-app/compare/v2.7.0...v2.8.0) (2022-12-09)


### Features

* **Errors:** Updated enhanced error messages to include error code ([5a0ff98](https://github.com/bullhorn/dataloader-app/commit/5a0ff98202d7f89eec0c55a60f840d64d12b0663))
* **Results:** Enhanced error messages ([#129](https://github.com/bullhorn/dataloader-app/issues/129)) ([6a1509e](https://github.com/bullhorn/dataloader-app/commit/6a1509ed017772b178af807d7c4cea7e8d3ec48d))

## [2.7.0](https://github.com/bullhorn/dataloader-app/compare/v2.6.2...v2.7.0) (2022-11-03)


### Features

* **Entities:** Added CandidateTaxInfo ([#156](https://github.com/bullhorn/dataloader-app/issues/156)) ([ab4211d](https://github.com/bullhorn/dataloader-app/commit/ab4211d0558b8d11286974af3757d5da433e726b))
* **Entities:** Added FederalTaxForm, StateTaxForm, and LocalTaxForm ([#154](https://github.com/bullhorn/dataloader-app/issues/154)) ([1841ebe](https://github.com/bullhorn/dataloader-app/commit/1841ebe43b9eaa51a8f31acc3c14d53c1f233b77))

### [2.6.2](https://github.com/bullhorn/dataloader-app/compare/v2.6.1...v2.6.2) (2022-06-17)


### Bug Fixes

* **Build:** Upgraded dependencies to fix auto-update ([17dd459](https://github.com/bullhorn/dataloader-app/commit/17dd459635910a5f8235bde444e92b053608f1bf))

### [2.6.1](https://github.com/bullhorn/dataloader-app/compare/v2.6.0...v2.6.1) (2022-06-17)


### Bug Fixes

* **Build:** Fixed the build of the App ([aebd421](https://github.com/bullhorn/dataloader-app/commit/aebd421a8cbb4a74d934dbab3fa2c4340d3addf0))

## [2.6.0](https://github.com/bullhorn/dataloader-app/compare/v2.5.1...v2.6.0) (2022-06-17)


### Features

* **Entities:** Added GeneralLedgerSegment1-5, GeneralLedgerServiceCode, and PersonCustomObjects 11-25 ([#152](https://github.com/bullhorn/dataloader-app/issues/152)) ([4cc3305](https://github.com/bullhorn/dataloader-app/commit/4cc3305ccaafc353f1e6d72ea78c808961e4b91a))

### [2.5.1](https://github.com/bullhorn/dataloader-app/compare/v2.5.0...v2.5.1) (2022-01-31)


### Bug Fixes

* **Build:** Upgrade to latest dependencies - routine maintenance ([#139](https://github.com/bullhorn/dataloader-app/issues/139)) ([7fa7128](https://github.com/bullhorn/dataloader-app/commit/7fa71281a76b2ee2496dde12855d9b2fa4d0c059))

## [2.5.0](https://github.com/bullhorn/dataloader-app/compare/v2.4.0...v2.5.0) (2022-01-28)


### Features

* **Fields:** Add additional customText fields to JobOrder and more ([#130](https://github.com/bullhorn/dataloader-app/issues/130)) ([ad392ff](https://github.com/bullhorn/dataloader-app/commit/ad392ff7445da5d543cb89ff09463a01e5bbf5c8))

## [2.4.0](https://github.com/bullhorn/dataloader-app/compare/v2.3.1...v2.4.0) (2021-06-29)


### Features

* **Entities:** Add Pay Bill Entities ([#126](https://github.com/bullhorn/dataloader-app/issues/126)) ([38ce0b7](https://github.com/bullhorn/dataloader-app/commit/38ce0b734344a5f274597edc77b60e89d6f05fa0))

### [2.3.1](https://github.com/bullhorn/dataloader-app/compare/v2.3.0...v2.3.1) (2020-12-16)


### Bug Fixes

* **Cannot Get Field Map:** Fix for https://github.com/bullhorn/dataloader-app/issues/2 ([3d69639](https://github.com/bullhorn/dataloader-app/commit/3d69639849305fe4b4ebe6b1c4e798373b82243c))

## [2.3.0](https://github.com/bullhorn/dataloader-app/compare/v2.2.1...v2.3.0) (2020-12-16)


### Features

* **Skip Duplicates:** Added option for skipping duplicates when loading ([#117](https://github.com/bullhorn/dataloader-app/issues/117)) ([505cc8e](https://github.com/bullhorn/dataloader-app/commit/505cc8e1bfba2bd83d9c8193da9e0886f6b570c3))


### Bug Fixes

* **Dependencies:** Updated to node 14 and latest dependencies ([#116](https://github.com/bullhorn/dataloader-app/issues/116)) ([aafeed4](https://github.com/bullhorn/dataloader-app/commit/aafeed430fc9a3367a78dad8aa6c324eccf8fc0e))
* **Dependencies:** Updating to latest dependencies ([711ba98](https://github.com/bullhorn/dataloader-app/commit/711ba98ea679d92129bd733c94e9c43943f07fff))

### [2.2.1](https://github.com/bullhorn/dataloader-app/compare/v2.2.0...v2.2.1) (2020-05-22)

## [2.2.0](https://github.com/bullhorn/dataloader-app/compare/v2.1.0...v2.2.0) (2020-04-01)


### Features

* **Legal:** Added license agreement ([8750835](https://github.com/bullhorn/dataloader-app/commit/8750835fa01f8f58d58d28b14cae010fda188ac4))

## [2.1.0](https://github.com/bullhorn/dataloader-app/compare/v2.0.2...v2.1.0) (2020-02-18)


### Features

* **Column Mapping:** Added sorting and filtering of header and sample data ([e8c91e2](https://github.com/bullhorn/dataloader-app/commit/e8c91e25a8aa30a4973967e173c824ec203fdb06))

### [2.0.2](https://github.com/bullhorn/dataloader-app/compare/v2.0.1...v2.0.2) (2020-02-15)

### [2.0.1](https://github.com/bullhorn/dataloader-app/compare/v2.0.0...v2.0.1) (2020-02-14)


### Bug Fixes

* **Column Mapping:** Association fields from the header value now populate the picker ([d5eb69b](https://github.com/bullhorn/dataloader-app/commit/d5eb69b232feb8f8e9e0263c310cb80daafcc46d))

## [2.0.0](https://github.com/bullhorn/dataloader-app/compare/v1.15.3...v2.0.0) (2020-02-13)


### ⚠ BREAKING CHANGES

* **Windows:** The app can now be released to the general audience

### Features

* **Windows:** Officially signed app ([1d04dbe](https://github.com/bullhorn/dataloader-app/commit/1d04dbe0a9489c008c38dcd98b35c4184a8f4d56))


### Bug Fixes

* **Column Mapping:** Fixed spacing on scrolling the form ([878aa64](https://github.com/bullhorn/dataloader-app/commit/878aa6466293a316190be92d2ed5cc472a4b7a7a))
* **Duplicate Check:** Fixed duplicate check being always on ([ff52b2c](https://github.com/bullhorn/dataloader-app/commit/ff52b2cd4f6f703f613c1ff0579950e6d2f3ba62))

### [1.15.3](https://github.com/bullhorn/dataloader-app/compare/v1.15.2...v1.15.3) (2020-02-11)


### Bug Fixes

* **Column Mapping:** Improved accuracy of automatic column mapping ([2b2886b](https://github.com/bullhorn/dataloader-app/commit/2b2886b84541fefdf0c33f694cb0953ea0b24ab3))
* **Column Mapping:** Using name instead of firstName/lastName for associated fields ([3957c79](https://github.com/bullhorn/dataloader-app/commit/3957c7999fb7dc303fa4c59512a35ea4b1dc3a88))
* **Filename:** Improved accuracy of automatic entity from filename ([859934b](https://github.com/bullhorn/dataloader-app/commit/859934b406a7bb6b25703efc08999d2dc2038a58))

### [1.15.2](https://github.com/bullhorn/dataloader-app/compare/v1.15.1...v1.15.2) (2020-02-07)


### Bug Fixes

* **Address:** Fix associated fields for address not showing up ([#103](https://github.com/bullhorn/dataloader-app/issues/103)) ([bced6e1](https://github.com/bullhorn/dataloader-app/commit/bced6e1ea2bb6cb50bd9b7b30321da6cded8da99))
* **Docs:** Add tip about preferred duplicate check fields ([7bd88b4](https://github.com/bullhorn/dataloader-app/commit/7bd88b4ecb1550c10893011ce5d2cf672a595d92))
* **Load:** Fixing the UI to not flash right before the table loads ([bffd980](https://github.com/bullhorn/dataloader-app/commit/bffd980c91bf8a3eae611fcbbc1c82a3b62dbf8e))

### [1.15.1](https://github.com/bullhorn/dataloader-app/compare/v1.15.0...v1.15.1) (2020-02-03)


### Bug Fixes

* **About:** Updated about modal ([#102](https://github.com/bullhorn/dataloader-app/issues/102)) ([660d6e8](https://github.com/bullhorn/dataloader-app/commit/660d6e844156337c1fcc42ee81abba7b6765828b))
* **Settings:** More descriptive error when field map settings call fails due to bad credentials ([#101](https://github.com/bullhorn/dataloader-app/issues/101)) ([70a2a6f](https://github.com/bullhorn/dataloader-app/commit/70a2a6f0fa5140fb032d4416a52a0b544e888d18))

## [1.15.0](https://github.com/bullhorn/dataloader-app/compare/v1.14.1...v1.15.0) (2020-01-27)


### Features

* **Column Mapping:** Added column mapping from any file to Bullhorn fields ([#97](https://github.com/bullhorn/dataloader-app/issues/97)) ([4b8fd31](https://github.com/bullhorn/dataloader-app/commit/4b8fd31aaf0e140e9d405c8c7d05f415ec90a665))


### Bug Fixes

* **Publish:** Added publishing of windows too ([01b60df](https://github.com/bullhorn/dataloader-app/commit/01b60df91ac18dc784e59ad5dc8a9690b9cfe6cf))

### [1.14.1](https://github.com/bullhorn/dataloader-app/compare/v1.14.0...v1.14.1) (2019-12-03)

## [1.14.0](https://github.com/bullhorn/dataloader-ui/compare/v1.13.0...v1.14.0) (2019-12-03)


### Features

* **Release:** Removing beta indicator for upcoming public release ([8fd87c3](https://github.com/bullhorn/dataloader-ui/commit/8fd87c3))
* **Sign:** Added Mac Signing/Notarization of App ([#100](https://github.com/bullhorn/dataloader-ui/issues/100)) ([9311bf5](https://github.com/bullhorn/dataloader-ui/commit/9311bf5))
* **Updates:** Added auto updates ([a03249b](https://github.com/bullhorn/dataloader-ui/commit/a03249b))

## [1.13.0](https://github.com/bullhorn/dataloader-ui/compare/v1.12.0...v1.13.0) (2019-11-15)


### Features

* **Settings:** Added Execute Form Triggers setting ([#99](https://github.com/bullhorn/dataloader-ui/issues/99)) ([b4df344](https://github.com/bullhorn/dataloader-ui/commit/b4df344da7fcc4bfc823dfa12755d4cf2beb87a9))

## [1.12.0](https://github.com/bullhorn/dataloader-ui/compare/v1.11.0...v1.12.0) (2019-10-08)


### Features

* **Run History:** Allow Deletes: https://github.com/bullhorn/dataloader-ui/issues/79 ([#96](https://github.com/bullhorn/dataloader-ui/issues/96)) ([c0f2af4](https://github.com/bullhorn/dataloader-ui/commit/c0f2af4))

## [1.11.0](https://github.com/bullhorn/dataloader-ui/compare/v1.10.0...v1.11.0) (2019-10-04)


### Bug Fixes

* **Tooltips:** Fixed tooltip position with better zoom out policy ([9a3d75b](https://github.com/bullhorn/dataloader-ui/commit/9a3d75b))


### Features

* **Settings:** Added credential check to determine if login is valid ([#95](https://github.com/bullhorn/dataloader-ui/issues/95)) ([b1e07f2](https://github.com/bullhorn/dataloader-ui/commit/b1e07f2))
* **Settings:** Removed environment URLs since it's no longer needed ([#94](https://github.com/bullhorn/dataloader-ui/issues/94)) ([305bbd1](https://github.com/bullhorn/dataloader-ui/commit/305bbd1))
* **UI:** Minor UI updates to loading screens ([f8c89f1](https://github.com/bullhorn/dataloader-ui/commit/f8c89f1))

<a name="1.10.0"></a>
# [1.10.0](https://github.com/bullhorn/dataloader-ui/compare/v1.9.0...v1.10.0) (2019-05-10)


### Features

* **Caching:** Updated to CLI version with caching and new Data Center ([#93](https://github.com/bullhorn/dataloader-ui/issues/93)) ([e1ca867](https://github.com/bullhorn/dataloader-ui/commit/e1ca867))



<a name="1.9.0"></a>
# [1.9.0](https://github.com/bullhorn/dataloader-ui/compare/v1.8.0...v1.9.0) (2018-12-10)


### Features

* **Settings:** Added Wildcard Search setting ([#92](https://github.com/bullhorn/dataloader-ui/issues/92)) ([02530ba](https://github.com/bullhorn/dataloader-ui/commit/02530ba))



<a name="1.8.0"></a>
# [1.8.0](https://github.com/bullhorn/dataloader-ui/compare/v1.7.0...v1.8.0) (2018-09-26)


### Features

* **Results:** Saving command line output for viewing later in history ([#89](https://github.com/bullhorn/dataloader-ui/issues/89)) ([041dd87](https://github.com/bullhorn/dataloader-ui/commit/041dd87))



<a name="1.7.0"></a>
# [1.7.0](https://github.com/bullhorn/dataloader-ui/compare/v1.6.0...v1.7.0) (2018-09-14)


### Features

* **File Encoding:** Added toggle for single byte encoding ([#86](https://github.com/bullhorn/dataloader-ui/issues/86)) ([d0d2465](https://github.com/bullhorn/dataloader-ui/commit/d0d2465))



<a name="1.6.0"></a>
# [1.6.0](https://github.com/bullhorn/dataloader-ui/compare/v1.5.0...v1.6.0) (2018-07-31)


### Bug Fixes

* **Results:** Removed distracting chart tooltips and highlighting/clicks ([#84](https://github.com/bullhorn/dataloader-ui/issues/84)) ([4c99fa3](https://github.com/bullhorn/dataloader-ui/commit/4c99fa3))


### Features

* **Settings:** Added Process Empty Associations setting ([#81](https://github.com/bullhorn/dataloader-ui/issues/81)) ([341a74f](https://github.com/bullhorn/dataloader-ui/commit/341a74f))
* **Settings:** Updated data center options ([#85](https://github.com/bullhorn/dataloader-ui/issues/85)) ([dbabbcb](https://github.com/bullhorn/dataloader-ui/commit/dbabbcb))



<a name="1.5.0"></a>
# [1.5.0](https://github.com/bullhorn/dataloader-ui/compare/v1.4.1...v1.5.0) (2018-06-26)


### Features

* **Settings:** Encrypted password/clientSecret fields in settings.json ([#76](https://github.com/bullhorn/dataloader-ui/issues/76)) ([05e67b7](https://github.com/bullhorn/dataloader-ui/commit/05e67b7))



<a name="1.4.1"></a>
## [1.4.1](https://github.com/bullhorn/dataloader-ui/compare/v1.4.0...v1.4.1) (2018-06-21)


### Bug Fixes

* **Settings:** Fixed the settings width to a better size ([#73](https://github.com/bullhorn/dataloader-ui/issues/73)) ([67da2f4](https://github.com/bullhorn/dataloader-ui/commit/67da2f4))



<a name="1.4.0"></a>
# [1.4.0](https://github.com/bullhorn/dataloader-ui/compare/v1.3.1...v1.4.0) (2018-06-20)


### Features

* **About Dialog:** Added an about dialog that always shows upon install ([#69](https://github.com/bullhorn/dataloader-ui/issues/69)) ([bfe60c2](https://github.com/bullhorn/dataloader-ui/commit/bfe60c2))



<a name="1.3.1"></a>
## [1.3.1](https://github.com/bullhorn/dataloader-ui/compare/v1.3.0...v1.3.1) (2018-06-19)


### Bug Fixes

* **Beta Indicator:** Put back beta indicator for pre-store release ([#68](https://github.com/bullhorn/dataloader-ui/issues/68)) ([c624560](https://github.com/bullhorn/dataloader-ui/commit/c624560))



<a name="1.3.0"></a>
# [1.3.0](https://github.com/bullhorn/dataloader-ui/compare/v1.2.0...v1.3.0) (2018-06-19)


### Features

* **Error Handling:** Provided instructions to install Java when missing ([#66](https://github.com/bullhorn/dataloader-ui/issues/66)) ([debef41](https://github.com/bullhorn/dataloader-ui/commit/debef41))



<a name="1.2.0"></a>
# [1.2.0](https://github.com/bullhorn/dataloader-ui/compare/v1.1.0...v1.2.0) (2018-06-16)


### Features

* **Results:** Stopped using Today and Yesterday for multi-day runs ([#64](https://github.com/bullhorn/dataloader-ui/issues/64)) ([69c44cf](https://github.com/bullhorn/dataloader-ui/commit/69c44cf))



<a name="1.1.0"></a>
# [1.1.0](https://github.com/bullhorn/dataloader-ui/compare/v1.0.3...v1.1.0) (2018-06-15)


### Features

* **Error Reporting:** Improved reporting of unlikely errors ([#60](https://github.com/bullhorn/dataloader-ui/issues/60)) ([f2c19c7](https://github.com/bullhorn/dataloader-ui/commit/f2c19c7))



<a name="1.0.3"></a>
## [1.0.3](https://github.com/bullhorn/dataloader-ui/compare/v1.0.2...v1.0.3) (2018-06-13)


### Bug Fixes

* **Settings:** Provide better error when credentials are missing ([0628862](https://github.com/bullhorn/dataloader-ui/commit/0628862))



<a name="1.0.2"></a>
## [1.0.2](https://github.com/bullhorn/dataloader-ui/compare/v1.0.1...v1.0.2) (2018-06-13)


### Bug Fixes

* **Input File:** Removed download button, fixed drag-n-drop and handling input file errors (#57)



<a name="1.0.1"></a>
## [1.0.1](https://github.com/bullhorn/dataloader-ui/compare/v1.0.0...v1.0.1) (2018-06-12)


### Bug Fixes

* **Input File:** Fixed the input file not resetting after a run ([#56](https://github.com/bullhorn/dataloader-ui/issues/56)) ([e3c0f63](https://github.com/bullhorn/dataloader-ui/commit/e3c0f63))



<a name="1.0.0"></a>
# [1.0.0](https://github.com/bullhorn/dataloader-ui/compare/v0.3.6...v1.0.0) (2018-06-12)


### Features

* **Release:** Releasing version 1.0 ([47192bf](https://github.com/bullhorn/dataloader-ui/commit/47192bf))


### BREAKING CHANGES

* **Release:** Moving out of beta



<a name="0.3.6"></a>
## [0.3.6](https://github.com/bullhorn/dataloader-ui/compare/v0.3.5...v0.3.6) (2018-06-12)


### Bug Fixes

* **Version:** Auto-updating the version and fixing the Travis build ([#52](https://github.com/bullhorn/dataloader-ui/issues/52)) ([50c6e51](https://github.com/bullhorn/dataloader-ui/commit/50c6e51))



<a name="0.3.5"></a>
## [0.3.5](https://github.com/bullhorn/dataloader-ui/compare/v0.3.4...v0.3.5) (2018-06-12)


### Bug Fixes

* **Version:** Upped version info ([#51](https://github.com/bullhorn/dataloader-ui/issues/51)) ([1ae24eb](https://github.com/bullhorn/dataloader-ui/commit/1ae24eb))



<a name="0.3.4"></a>
## [0.3.4](https://github.com/bullhorn/dataloader-ui/compare/v0.3.3...v0.3.4) (2018-06-12)


### Bug Fixes

* **Version:** Removed version dialog and moved version to title ([#50](https://github.com/bullhorn/dataloader-ui/issues/50)) ([7c59c21](https://github.com/bullhorn/dataloader-ui/commit/7c59c21))



<a name="0.3.3"></a>
## [0.3.3](https://github.com/bullhorn/dataloader-ui/compare/v0.3.2...v0.3.3) (2018-06-10)


### Bug Fixes

* **Window Size:** Added a minimum height/width to the app ([#49](https://github.com/bullhorn/dataloader-ui/issues/49)) ([ae1a500](https://github.com/bullhorn/dataloader-ui/commit/ae1a500))



<a name="0.3.2"></a>
## [0.3.2](https://github.com/bullhorn/dataloader-ui/compare/v0.3.1...v0.3.2) (2018-06-10)


### Bug Fixes

* **Zoom:** Zoomed out to fit more content on screen [#48](https://github.com/bullhorn/dataloader-ui/issues/48) ([1f3a620](https://github.com/bullhorn/dataloader-ui/commit/1f3a620))



<a name="0.3.1"></a>
## [0.3.1](https://github.com/bullhorn/dataloader-ui/compare/v0.3.0...v0.3.1) (2018-06-10)


### Bug Fixes

* **Settings:** Fixed settings modal size and save button behavior ([#47](https://github.com/bullhorn/dataloader-ui/issues/47)) ([119681f](https://github.com/bullhorn/dataloader-ui/commit/119681f))



<a name="0.3.0"></a>
# [0.3.0](https://github.com/bullhorn/dataloader-ui/compare/v0.2.0...v0.3.0) (2018-06-09)


### Features

* **About:** Added version info of Data Loader being used by the UI ([#46](https://github.com/bullhorn/dataloader-ui/issues/46)) ([9b9ca70](https://github.com/bullhorn/dataloader-ui/commit/9b9ca70))
* **Usability:** Added open link for CSV file ([#44](https://github.com/bullhorn/dataloader-ui/issues/44)) ([673672f](https://github.com/bullhorn/dataloader-ui/commit/673672f))



<a name="0.2.0"></a>
# [0.2.0](https://github.com/bullhorn/dataloader-ui/compare/v0.1.0...v0.2.0) (2018-06-07)


### Features

* **Chart:** Upgraded to animated color chart ([#43](https://github.com/bullhorn/dataloader-ui/issues/43)) ([54c59e1](https://github.com/bullhorn/dataloader-ui/commit/54c59e1))
* **Run History:** Run History is now available ([540d29c](https://github.com/bullhorn/dataloader-ui/commit/540d29c))
* **Settings:** Moved settings page to a settings modal ([#38](https://github.com/bullhorn/dataloader-ui/issues/38)) ([5b134e0](https://github.com/bullhorn/dataloader-ui/commit/5b134e0))



<a name="0.1.0"></a>
# [0.1.0](https://github.com/bullhorn/dataloader-ui/compare/v0.0.1...v0.1.0) (2018-05-02)


### Features

* **Run History:** Keeping full history of runs in the runs folder ([6ba6025](https://github.com/bullhorn/dataloader-ui/commit/6ba6025))



<a name="0.0.1"></a>
## 0.0.1 (2018-02-01)
