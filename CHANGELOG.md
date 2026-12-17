# CHANGELOG

> Package changelog.

<section class="release" id="unreleased">

## Unreleased (2026-12-17)

<section class="breaking-changes">

### BREAKING CHANGES

-   [`0f8b803`](https://github.com/stdlib-js/stdlib/commit/0f8b8033638a81ea93dc14b3eba0ca5d8d8dab0c): use separate output arrays

    -   To migrate, users should provide separate output arrays for storing the `sum` and number of non-NaN elements. This change was made in order to unify API design across different precisions. E.g., using a single output array for float32 was not tenable due to relatively small safe integers before precision loss.

</section>

<!-- /.breaking-changes -->

<section class="commits">

### Commits

<details>

-   [`0f8b803`](https://github.com/stdlib-js/stdlib/commit/0f8b8033638a81ea93dc14b3eba0ca5d8d8dab0c) - **refactor:** update `blas/ext/base/gnannsumpw` to use separate output arrays [(#17477)](https://github.com/stdlib-js/stdlib/pull/17477) _(by Ujjwal Verma)_
-   [`06cfc24`](https://github.com/stdlib-js/stdlib/commit/06cfc24f6e476f83649e6e35cacfee6b1a525a66) - **bench:** refactor to use string interpolation in `blas/ext/base` [(#11377)](https://github.com/stdlib-js/stdlib/pull/11377) _(by Karan Anand)_

</details>

</section>

<!-- /.commits -->

<section class="contributors">

### Contributors

A total of 2 people contributed to this release. Thank you to the following contributors:

-   Karan Anand
-   Ujjwal Verma

</section>

<!-- /.contributors -->

</section>

<!-- /.release -->

<section class="release" id="v0.1.1">

## 0.1.1 (2026-02-07)

No changes reported for this release.

</section>

<!-- /.release -->

<section class="release" id="v0.1.0">

## 0.1.0 (2026-01-29)

<section class="features">

### Features

-   [`cbd656d`](https://github.com/stdlib-js/stdlib/commit/cbd656db90d14e150baa2a23deb44cb645ef2298) - add `blas/ext/base/gnannsumpw`

</section>

<!-- /.features -->

<section class="commits">

### Commits

<details>

-   [`2035f34`](https://github.com/stdlib-js/stdlib/commit/2035f344a1a469278042b7532f034dc6119933b3) - **docs:** add function documentation _(by Athan Reines)_
-   [`d94514b`](https://github.com/stdlib-js/stdlib/commit/d94514bc9418f5b42df6233204d5005d53af00ca) - **docs:** clean-up TSDoc declaration comments _(by Philipp Burckhardt)_
-   [`cbd656d`](https://github.com/stdlib-js/stdlib/commit/cbd656db90d14e150baa2a23deb44cb645ef2298) - **feat:** add `blas/ext/base/gnannsumpw` _(by Athan Reines)_

</details>

</section>

<!-- /.commits -->

<section class="contributors">

### Contributors

A total of 2 people contributed to this release. Thank you to the following contributors:

-   Athan Reines
-   Philipp Burckhardt

</section>

<!-- /.contributors -->

</section>

<!-- /.release -->

