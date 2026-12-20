---
id: "alin-quiz-npc-pr-3-091017-1-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 3 Aljabar Linier"
paper_slug: "alin-pr-3-091017-1"
question_number: 9
question_label: "B.2"
points: 4
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "short-answer"
correct_choice:
  - "{E11, E12, E21, E22, E31, E32}"
  - "{E11, E12, E21, E22, E31 + E32, E32}"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-pr-3-091017-1-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 3_091017 (1).pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Academic year and term are not printed. The deadline line only gives Kamis, 19 Oktober 2017."
---

## Problem

2. [4] Berikan dua basis berbeda untuk $M^{3 \times 2}$, yaitu ruang vektor yang berisi semua matriks berordo $3 \times 2$.

## Hint

The dimension is $6$ (three rows times two columns), so each basis consists of six independent matrices.

## Solution

Let $E_{ij}$ be the $3 \times 2$ matrix with a $1$ in row $i$, column $j$ and $0$ elsewhere. The space $M^{3\times 2}$ has dimension $3 \cdot 2 = 6$.

First basis:

$$\mathcal{B}_1 = \{E_{11}, E_{12}, E_{21}, E_{22}, E_{31}, E_{32}\}.$$

Second, different basis:

$$\mathcal{B}_2 = \{E_{11}, E_{12}, E_{21}, E_{22}, E_{31} + E_{32}, E_{32}\}.$$

$\mathcal{B}_1$ is the standard basis. For $\mathcal{B}_2$, if $c_1 E_{11} + c_2 E_{12} + c_3 E_{21} + c_4 E_{22} + c_5 (E_{31} + E_{32}) + c_6 E_{32} = 0$, then entry by entry $c_1 = c_2 = c_3 = c_4 = c_5 = 0$ and $c_5 + c_6 = 0$, so $c_6 = 0$. Six independent matrices in a space of dimension six form a basis.
