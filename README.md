# Pokémon Matchup Helper

Pokémon GOのレイドやジム向けに、相手のタイプ相性と対策候補を調べられる非公式のファンメイドWebサービスです。このリポジトリは、ポートフォリオとして実装を閲覧するためのものです。

[本番サービスで試す](https://pokemon.akidon.net/matchup/)

## 主な機能

- 相手ポケモンを名前やフォームから検索し、タイプ相性を表示
- 相手のタイプを直接選択し、複合タイプの相性を確認
- 対策ポケモンと通常技・スペシャル技の組み合わせを表示

## 実装の特徴

- **タイプ相性と対策候補の評価** — 複合タイプの相性倍率を掛け合わせ、技構成の簡易的な攻撃サイクル、種族値、相手から受ける相性をもとに候補を順位付けします。
- **フォームの扱い** — 同じポケモンでもフォームを区別し、メガシンカやゲンシカイキなどのタイプ・種族値の差分を扱います。
- **データ読み込みと表示** — jQueryでJSONを読み込み、データがそろってから検索と相性表示を初期化します。18タイプのアイコンはWebPスプライトとして表示します。

## 使用技術と構成

HTML・EJS、CSS・SCSS、JavaScript・jQuery 3.8.0を使っています。開発・ビルドにはNode.js、Gulp 5、BrowserSyncを使います。

- `develop/matchup/index.ejs` と `common/` — ページと共通テンプレート
- `develop/matchup/js/` — 検索、フォーム処理、相性・対策候補の計算と表示
- `develop/matchup/css/` と `images/` — SCSS、ヘッダー画像、タイプスプライト
- `gulpfile.js` — EJS・SCSSの処理、静的ファイルのコピー、ローカル配信・監視。CSSのソースマップは開発時のみ出力

## データとローカル実行の制限

**このリポジトリ単体ではアプリケーションは正常に動作しません。** 第三者由来データの再配布許可を確認できていないため、生成済みJSON、生データ、取得・生成ツールは同梱していません。フォームのタイプ補正と表示名に使う対応表も、構造と参照処理を残し、具体値は省略しています。本番ではPokeMinersのGame Masterと言語データを加工したJSONを使用しています。出典の記載は、そのデータの利用・再配布許可を示すものではありません。

`npm ci` で開発依存をインストールできますが、`npx gulp compile` は配信対象のJSONを必要とするため、この構成では完了しません。データ更新用のnpmスクリプトも、対応するツールを同梱していないため実行できません。操作の確認は上記の本番サービスをご利用ください。

## 権利とクレジット

Pokémon・Pokémon GOの名称、商標、関連素材の権利は各権利者に帰属します。本サービスはScopely Exploreおよびポケモン関連の権利者とは無関係です。ヘッダー画像、タイプアイコン、ファビコンは独自制作です。

- [Eric MeyerのReset CSS v2.0](https://meyerweb.com/eric/tools/css/reset/) — パブリックドメイン。SCSSに取り込み、出典コメントを保持しています。
- [jQuery](https://jquery.com/license/) — MITライセンス。公式CDNからSRI付きで読み込んでいます。
- Google Fonts — [Josefin Sans](https://github.com/google/fonts/blob/main/ofl/josefinsans/OFL.txt)、[Itim](https://github.com/google/fonts/blob/main/ofl/itim/OFL.txt)、[Kaisei Opti](https://github.com/google/fonts/blob/main/ofl/kaiseiopti/OFL.txt) を外部から読み込んでいます。各フォントはSIL Open Font License 1.1です。
- 本番データの出典 — [PokeMiners/game_masters](https://github.com/PokeMiners/game_masters)、[PokeMiners/pogo_assets](https://github.com/PokeMiners/pogo_assets)。

自作コードには、利用・改変・再配布を包括的に許諾するライセンスを付与していません。GitHubでソースを閲覧できることによって、自由な再利用が許諾されるわけではありません。第三者のコード、ライブラリ、フォントには、それぞれのライセンスが適用されます。
