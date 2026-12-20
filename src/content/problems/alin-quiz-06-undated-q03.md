---
id: "alin-quiz-06-undated-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Kuis 6 Aljabar Linear Kelas D"
paper_slug: "alin-quiz-06-undated"
question_number: 3
question_label: "3"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-06-undated-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis random versi lama/Kuis 6 Kelas D.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Parts a and b carry separate printed weights (15 and 15), and points is null because no single weight is printed."
  - "The paper prints no academic year or term. Both are Unknown."
---

## Problem

3. Misalkan $T: \mathbb{R}^{3} \to M^{2 \times 2}$, dengan

$$T((a,b,c)) = \begin{bmatrix} a & 0 \\ a + c & b \end{bmatrix}$$

a. [15 poin] Tentukan $\ker(T)$ dan $\operatorname{nulitas}(T)$ dan sertakan penjelasan untuk jawaban yang diberikan.

b. [15 poin] Tentukan $\operatorname{range}(T)$ dan $\operatorname{rank}(T)$ dan sertakan penjelasan untuk jawaban yang diberikan.

## Hint

For the kernel, solve $T((a,b,c))$ equal to the zero matrix. For the range, describe the possible outputs as the parameters $a,b,c$ vary, then count a basis.

## Solution

**a. Kernel and nullity.** A vector lies in $\ker(T)$ exactly when its image is the zero matrix:

$$\begin{bmatrix} a & 0 \\ a + c & b \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix} \iff a = 0,\quad b = 0,\quad a + c = 0 \iff a = b = c = 0.$$

Hence

$$\ker(T) = \{(0,0,0)\} = \{\vec{0}\}, \qquad \operatorname{nulitas}(T) = \dim \ker(T) = 0.$$

The only vector mapped to the zero matrix is the zero vector, which means $T$ is injective.

**b. Range and rank.** By definition,

$$\operatorname{range}(T) = \left\{ \begin{bmatrix} a & 0 \\ a + c & b \end{bmatrix} : a, b, c \in \mathbb{R} \right\}.$$

Put $d = a + c$. Since $c$ is free, $d$ ranges over all of $\mathbb{R}$, and

$$\operatorname{range}(T) = \left\{ \begin{bmatrix} a & 0 \\ d & b \end{bmatrix} : a, b, d \in \mathbb{R} \right\},$$

the subspace of $M^{2 \times 2}$ consisting of matrices whose upper-right entry is $0$. A basis is

$$\left\{ \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}, \begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix}, \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix} \right\},$$

so $\operatorname{rank}(T) = \dim \operatorname{range}(T) = 3$.

As a consistency check, the rank-nullity theorem gives $\operatorname{rank}(T) + \operatorname{nulitas}(T) = 3 + 0 = 3 = \dim \mathbb{R}^{3}$.
