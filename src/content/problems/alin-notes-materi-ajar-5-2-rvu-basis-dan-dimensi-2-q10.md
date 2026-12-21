---
id: "alin-notes-materi-ajar-5-2-rvu-basis-dan-dimensi-2-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2 RVU Basis dan Dimensi"
paper_slug: "alin-notes-materi-ajar-5-2-rvu-basis-dan-dimensi-2"
question_number: 10
question_label: "Matriks koordinat (M^2x2)"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-2-rvu-basis-dan-dimensi-2-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2 RVU Basis dan Dimensi-2.pdf (p. 30)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Worked example from the RVU Basis dan Dimensi deck, fully answered on the slide. No rubric or answer key exists."
  - "The task line on the slide repeats 'a = (1, 2, 3)' from the R^3 example, but a is the 2x2 matrix [[2,1],[1,0]] displayed above it. Kept verbatim, and the solution uses the matrix."
  - "Academic year and term are not printed on the slides."
---

## Problem

Diberikan dua basis berbeda dari $M^{2x2}$: $B_1$, $B_2$
$$B_1 = \left\{ \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}, \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}, \begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix}, \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix} \right\}, \qquad B_2 = \left\{ \begin{bmatrix} 5 & 0 \\ 0 & 0 \end{bmatrix}, \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}, \begin{bmatrix} 0 & 1 \\ 0 & 1 \end{bmatrix}, \begin{bmatrix} 0 & 0 \\ 1 & 1 \end{bmatrix} \right\}, \qquad \mathbf{a} = \begin{bmatrix} 2 & 1 \\ 1 & 0 \end{bmatrix}$$

- Nyatakan $\mathbf{a} = (1, 2, 3)$ sebagai kombinasi linier vektor-vektor basis.
- Nyatakan matriks koordinat $\mathbf{a}$ relatif terhadap dua basis tersebut.

## Hint

Relative to $B_1$, read the four entries of the matrix. Relative to $B_2$, write $\mathbf{a} = \alpha_1M_1 + \alpha_2M_2 + \alpha_3M_3 + \alpha_4M_4$ and compare the four entries to get a linear system in $\alpha_1, \dots, \alpha_4$.

## Solution

The task line on the slide prints $\mathbf{a} = (1, 2, 3)$, copied from the preceding $R^3$ example. The vector under consideration here is the matrix $\mathbf{a} = \begin{bmatrix} 2 & 1 \\ 1 & 0 \end{bmatrix}$, and the solution below uses it.

**Relative to $B_1$:** the four basis matrices are the elementary matrices $E_{11}, E_{12}, E_{21}, E_{22}$, so
$$\mathbf{a} = 2E_{11} + 1E_{12} + 1E_{21} + 0E_{22}, \qquad [\mathbf{a}]_{B_1} = \begin{bmatrix} 2 \\ 1 \\ 1 \\ 0 \end{bmatrix}.$$

**Relative to $B_2$:** write
$$\begin{bmatrix} 2 & 1 \\ 1 & 0 \end{bmatrix} = \alpha_1\begin{bmatrix} 5 & 0 \\ 0 & 0 \end{bmatrix} + \alpha_2\begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix} + \alpha_3\begin{bmatrix} 0 & 1 \\ 0 & 1 \end{bmatrix} + \alpha_4\begin{bmatrix} 0 & 0 \\ 1 & 1 \end{bmatrix}.$$
Comparing entries gives
$$\begin{aligned} 5\alpha_1 + \alpha_2 &= 2 \\ \alpha_2 + \alpha_3 &= 1 \\ \alpha_2 + \alpha_4 &= 1 \\ \alpha_2 + \alpha_3 + \alpha_4 &= 0 \end{aligned}$$
Subtracting the third equation from the fourth gives $\alpha_3 = -1$, then the second gives $\alpha_2 = 2$ and the third gives $\alpha_4 = -1$. The first equation gives $5\alpha_1 = 0$, so $\alpha_1 = 0$. Hence
$$[\mathbf{a}]_{B_2} = \begin{bmatrix} 0 \\ 2 \\ -1 \\ -1 \end{bmatrix}.$$

Check: $0\begin{bmatrix} 5 & 0 \\ 0 & 0 \end{bmatrix} + 2\begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix} - 1\begin{bmatrix} 0 & 1 \\ 0 & 1 \end{bmatrix} - 1\begin{bmatrix} 0 & 0 \\ 1 & 1 \end{bmatrix} = \begin{bmatrix} 2 & 2-1 \\ 2-1 & 2-1-1 \end{bmatrix} = \begin{bmatrix} 2 & 1 \\ 1 & 0 \end{bmatrix}$.
