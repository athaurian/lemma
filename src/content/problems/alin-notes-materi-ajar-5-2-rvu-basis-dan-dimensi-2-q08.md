---
id: "alin-notes-materi-ajar-5-2-rvu-basis-dan-dimensi-2-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2 RVU Basis dan Dimensi"
paper_slug: "alin-notes-materi-ajar-5-2-rvu-basis-dan-dimensi-2"
question_number: 8
question_label: "Matriks koordinat (R^3)"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-2-rvu-basis-dan-dimensi-2-q08.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2 RVU Basis dan Dimensi-2.pdf (p. 28)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Worked example from the RVU Basis dan Dimensi deck, fully answered on the slide. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Diberikan dua basis berbeda dari $R^3$: $B_1$, $B_2$
$$B_1 = \{\mathbf{i}, \mathbf{j}, \mathbf{k}\}, \qquad B_2 = \{(0, 0, 1), (0, 1, 0), (1, 1, 1)\}$$

- Nyatakan $\mathbf{a} = (1, 2, 3)$ sebagai kombinasi linier vektor-vektor basis.
- Nyatakan matriks koordinat $\mathbf{a}$ relatif terhadap dua basis tersebut.

## Hint

For $B_2$, write $\mathbf{a} = \alpha_1(0,0,1) + \alpha_2(0,1,0) + \alpha_3(1,1,1)$ and compare the three coordinates. The coordinates relative to $B_1$ are immediate because $B_1$ is the standard basis.

## Solution

**Relative to $B_1 = \{\mathbf{i}, \mathbf{j}, \mathbf{k}\}$:**
$$\mathbf{a} = (1, 2, 3) = 1\mathbf{i} + 2\mathbf{j} + 3\mathbf{k}, \qquad [\mathbf{a}]_{B_1} = \begin{bmatrix} 1 \\ 2 \\ 3 \end{bmatrix}.$$

**Relative to $B_2$:** write
$$(1, 2, 3) = \alpha_1(0, 0, 1) + \alpha_2(0, 1, 0) + \alpha_3(1, 1, 1).$$
Comparing coordinates gives
$$\alpha_3 = 1, \qquad \alpha_2 + \alpha_3 = 2, \qquad \alpha_1 + \alpha_3 = 3,$$
so $\alpha_3 = 1$, $\alpha_2 = 1$ and $\alpha_1 = 2$. Hence
$$\mathbf{a} = 2(0, 0, 1) + 1(0, 1, 0) + 1(1, 1, 1), \qquad [\mathbf{a}]_{B_2} = \begin{bmatrix} 2 \\ 1 \\ 1 \end{bmatrix}.$$

Check: $2(0,0,1) + 1(0,1,0) + 1(1,1,1) = (1, 2, 3)$.
