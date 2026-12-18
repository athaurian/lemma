---
id: "dm1-slides-1-aturandasarberhitung-rev2-q08"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Analisis Kombinatorik 1: Aturan Dasar Berhitung (Slides, Discrete Mathematics 1)"
paper_slug: "dm1-slides-1-aturandasarberhitung-rev2"
question_number: 8
question_label: "Latihan Soal 2"
points: null
language: "id"
topics:
  - "counting-rules"
  - "permutations-and-combinations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-slides-1-aturandasarberhitung-rev2-q08.py"
source_files:
  - "md_01/slides/1_aturandasarberhitung_rev2.pdf (p. 14)"
  - "md_01/slides/1_aturandasarberhitung_rev2.pdf (p. 15)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide presents this as 'Latihan Soal 2' across two pages with a complete worked solution, which was used as the source for the solution here."
  - "The word MAHASISWA has 9 letters with A three times and S twice, so the total number of distinct strings is $9!/(3!\\,2!) = 30240$."
  - "Academic year and term are not printed on the slides, so both are Unknown."
---

## Problem

Berapa banyak variasi string berbeda dengan panjang 9 huruf yang dapat dibentuk dari huruf-huruf pada kata ‘MAHASISWA’ jika string harus mengandung substring ‘HSW’ atau ‘MA’?

## Hint

Treat each required substring as a single block, count the arrangements of the resulting multiset, then apply inclusion-exclusion to the two conditions.

## Solution

The word MAHASISWA is the multiset $\{M, A, A, A, H, S, S, I, W\}$, so every string uses all 9 letters. Let

- $n_1$ counts the strings that contain ‘HSW’.
- $n_2$ counts the strings that contain ‘MA’.
- $m$ counts the strings that contain both.

The sum rule with subtraction gives the answer $n_1 + n_2 - m$.

**Computing $n_1$.** Glue HSW into one block. The 7 objects are then the multiset $\{\text{HSW}, M, I, S, A, A, A\}$. Treating all objects as distinct and ordered produces

$$7 \cdot 6 \cdot 5 \cdot 4 \cdot 3 \cdot 2 \cdot 1 = 7! = 5040.$$

The three A’s are identical, so each string is counted $3! = 6$ times and the division rule yields

$$n_1 = \frac{5040}{6} = 840.$$

**Computing $n_2$.** Glue MA into one block. The 8 objects are ‘MA’, ‘W’, ‘I’, ‘H’, ‘S’, ‘S’, ‘A’, ‘A’, which gives $8! = 40320$ ordered arrangements. Swapping the two S’s or the two A’s leaves the string unchanged, so each string is counted $2 \cdot 2 = 4$ times:

$$n_2 = \frac{40320}{2 \cdot 2} = 10080.$$

**Computing $m$.** Both blocks present leaves the 6 objects ‘HSW’, ‘MA’, ‘I’, ‘S’, ‘A’, ‘A’, with $6! = 720$ ordered arrangements and two identical A’s:

$$m = \frac{720}{2} = 360.$$

**Final count.** Combining the three values,

$$n_1 + n_2 - m = 840 + 10080 - 360 = \boxed{10560}.$$

So 10560 different strings contain ‘HSW’ or ‘MA’.
