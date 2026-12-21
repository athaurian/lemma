---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q30"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q30.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 458 / book p. 444)"
rubric_files: []
has_diagram: false
---

## Problem

27. Let $A$ be any $n \times n$ matrix with complex entries, and define the matrices $B$ and $C$ to be
$$B = \frac{1}{2}(A + A^{*}) \quad \text{and} \quad C = \frac{1}{2i}(A - A^{*}).$$
(a) Show that $B$ and $C$ are Hermitian.

(b) Show that $A = B + iC$ and $A^{*} = B - iC$.

(c) What condition must $B$ and $C$ satisfy for $A$ to be normal?

## Hint

Use $(A+B)^{*} = A^{*}+B^{*}$ and $(kA)^{*} = \bar{k}A^{*}$, then expand $AA^{*}$ and $A^{*}A$ in terms of $B$ and $C$.

## Solution

(a) Since $(A^{*})^{*} = A$ and conjugation reverses the order of scalar factors,
$$B^{*} = \frac{1}{2}(A + A^{*})^{*} = \frac{1}{2}(A^{*} + A) = B,$$
$$C^{*} = \left(\frac{A - A^{*}}{2i}\right)^{*} = \frac{A^{*} - A}{\overline{2i}} = \frac{A^{*} - A}{-2i} = \frac{A - A^{*}}{2i} = C.$$
So $B$ and $C$ are Hermitian.

(b) Adding the definitions,
$$B + iC = \frac{A + A^{*}}{2} + \frac{i(A - A^{*})}{2i} = \frac{A + A^{*}}{2} + \frac{A - A^{*}}{2} = A,$$
$$B - iC = \frac{A + A^{*}}{2} - \frac{A - A^{*}}{2} = A^{*}.$$

(c) Using (b),
$$AA^{*} = (B + iC)(B - iC) = B^2 + C^2 + i(CB - BC),$$
$$A^{*}A = (B - iC)(B + iC) = B^2 + C^2 + i(BC - CB).$$
Thus $AA^{*} = A^{*}A$ if and only if $CB - BC = BC - CB$, that is, $BC = CB$. So $A$ is normal exactly when $B$ and $C$ commute.
