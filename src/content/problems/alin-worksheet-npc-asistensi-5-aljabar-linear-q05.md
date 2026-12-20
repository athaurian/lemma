---
id: "alin-worksheet-npc-asistensi-5-aljabar-linear-q05"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 5 Aljabar Linear (22 Oktober 2025)"
paper_slug: "alin-worksheet-npc-asistensi-5-aljabar-linear"
question_number: 5
question_label: "Slide 10"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$\{1, x, x^2, x^3\}$'
  - key: "b"
    text: '$\{100x, 2x - x^2, 3x^2, 4x^3 + 5x^2\}$'
  - key: "c"
    text: '$\{100, 2x + 1, 3x^2, 4x^3\}$'
  - key: "d"
    text: '$\{100x, 2x + 1, 3x^2, 4x^3, 0\}$'
correct_choice: "b"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-5-aljabar-linear-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 5 Aljabar Linear.pdf (p. 10)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The presenter circles d on the next slide. That is incorrect: the zero vector does not reduce a span, and the four nonzero elements of d are independent in the 4-dimensional P^3. Option b is the set that does not span, because all of its members have zero constant term. Checked with SymPy."
---

## Problem

Yang mana yang tidak merentang $p^3$

a. $\{1, x, x^2, x^3\}$

b. $\{100x, 2x - x^2, 3x^2, 4x^3 + 5x^2\}$

c. $\{100, 2x + 1, 3x^2, 4x^3\}$

d. $\{100x, 2x + 1, 3x^2, 4x^3, 0\}$

## Hint

$P^3$ has dimension 4. Compute the rank of each set's coordinate vectors, or look for an element of $P^3$ that one of the sets can never produce.

## Solution

The answer is **b**.

Use the standard basis $\{1, x, x^2, x^3\}$ and turn each option into a matrix whose columns are the coordinate vectors. The ranks are

$$\operatorname{rank} M_a = 4, \qquad \operatorname{rank} M_b = 3, \qquad \operatorname{rank} M_c = 4, \qquad \operatorname{rank} M_d = 4.$$

Only b has rank $3 < 4 = \dim P^3$, so b is the set that does not span. Concretely, every polynomial in b has zero constant term, so every linear combination has zero constant term too, while $1 \in P^3$ is not of that form.

The other options do span. Option a is the standard basis. In c the constant is produced by $100$, and in d by $2x + 1$. Option d contains the zero vector, but that does not shrink its span: its four nonzero elements are independent, so they already form a basis of $P^3$.
