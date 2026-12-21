---
id: "alin-notes-materi-ajar-5-2-rvu-basis-dan-dimensi-2-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2 RVU Basis dan Dimensi"
paper_slug: "alin-notes-materi-ajar-5-2-rvu-basis-dan-dimensi-2"
question_number: 9
question_label: "Matriks koordinat (P^3)"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-2-rvu-basis-dan-dimensi-2-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2 RVU Basis dan Dimensi-2.pdf (p. 29)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Worked example from the RVU Basis dan Dimensi deck, fully answered on the slide. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Diberikan dua basis berbeda dari $P^3$: $B_1$, $B_2$
$$B_1 = \{1, x, x^2, x^3\}, \qquad B_2 = \{1, x, 2x^2, x^3 + x^2 + 2x + 1\}$$

- Nyatakan $\mathbf{a} = 2x^2 + 5$ sebagai kombinasi linier vektor-vektor basis.
- Nyatakan matriks koordinat $\mathbf{a}$ relatif terhadap dua basis tersebut.

## Hint

For $B_2$, write $2x^2 + 5 = \alpha_1 + \alpha_2x + \alpha_3(2x^2) + \alpha_4(x^3 + x^2 + 2x + 1)$ and compare the coefficients of $1, x, x^2, x^3$.

## Solution

**Relative to $B_1 = \{1, x, x^2, x^3\}$:**
$$2x^2 + 5 = 5\cdot 1 + 0\cdot x + 2\cdot x^2 + 0\cdot x^3, \qquad [\mathbf{a}]_{B_1} = \begin{bmatrix} 5 \\ 0 \\ 2 \\ 0 \end{bmatrix}.$$

**Relative to $B_2$:** write
$$2x^2 + 5 = \alpha_1 + \alpha_2x + \alpha_3(2x^2) + \alpha_4(x^3 + x^2 + 2x + 1).$$
Collecting powers of $x$:
$$\begin{aligned} \text{constant: } & \alpha_1 + \alpha_4 = 5 \\ x\text{: } & \alpha_2 + 2\alpha_4 = 0 \\ x^2\text{: } & 2\alpha_3 + \alpha_4 = 2 \\ x^3\text{: } & \alpha_4 = 0 \end{aligned}$$

From $\alpha_4 = 0$ we get $\alpha_1 = 5$, $\alpha_2 = 0$ and $\alpha_3 = 1$. Hence
$$2x^2 + 5 = 5\cdot 1 + 0\cdot x + 1\cdot(2x^2) + 0\cdot(x^3 + x^2 + 2x + 1), \qquad [\mathbf{a}]_{B_2} = \begin{bmatrix} 5 \\ 0 \\ 1 \\ 0 \end{bmatrix}.$$
