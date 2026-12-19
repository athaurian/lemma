---
id: "dm2-quiz-03-q03"
course: "dm2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 3 Matematika Diskret 2 - Relations"
paper_slug: "dm2-quiz-03"
question_number: 3
question_label: "3"
points: null
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 3.pdf (p. 3)"
rubric_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 3.pdf (p. 3)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: no question paper is archived. The statement is recovered from the solution sheet (p. 3)."
  - "The paper prints only the date (Rabu, 3 Mei 2023); academic year and term are inferred from it as 2022/2023 Even."
---

## Problem

3. Diberikan relasi $R$ yang merupakan relasi pada suatu himpunan tak kosong $A$. Jika $R$ merupakan suatu relasi yang bersifat irrefleksif, apakah $R^{2}$ dapat bersifat irrefleksif? Jelaskan!

## Hint

Look at what $R^{2} = R \circ R$ contains when $R$ has both $(a, b)$ and $(b, a)$, and compare with the case where $R$ has a single pair.

## Solution

Belum tentu (not necessarily). Take $A = \{a, b\}$ with $R = \{(a, b), (b, a)\}$. Then $R$ is irreflexive, but $R^{2} = R \circ R$ contains $(a, a)$ (because $a \to b \to a$) and $(b, b)$, so $R^{2}$ is not irreflexive.

$R^{2}$ can also be irreflexive: with $A = \{a, b\}$ and $R = \{(a, b)\}$, $R$ is irreflexive and $R^{2} = \varnothing$, which is irreflexive (vacuously).

So irreflexivity of $R$ neither forces nor forbids irreflexivity of $R^{2}$.

## Rubric Notes

Official solution, p. 3, verbatim (math in KaTeX):

Belum tentu, terdapat counter example dari pernyataan tersebut. Misal R berisi $\{(a, b), (b, a)\}$ maka $R^{2}$ akan mengandung $(a, a)$.