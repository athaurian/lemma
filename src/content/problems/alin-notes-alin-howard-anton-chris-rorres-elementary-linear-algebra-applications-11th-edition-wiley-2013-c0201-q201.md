---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q201"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.6 (Change of Basis)"
paper_slug: "alin-anton-11e-es46"
question_number: 201
question_label: "9"
language: "en"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 235)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. A25, Answers to Exercises)"
has_diagram: false
---

## Problem

Let $S$ be the standard basis for $\mathbb{R}^3$, and let $B = \{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$ be the basis in which $\mathbf{v}_1 = (1, 2, 1)$, $\mathbf{v}_2 = (2, 5, 0)$, and $\mathbf{v}_3 = (3, 3, 8)$.

(a) Find the transition matrix $P_{B \to S}$ by inspection.

(b) Use Formula (14) to find the transition matrix $P_{S \to B}$.

(c) Confirm that $P_{B \to S}$ and $P_{S \to B}$ are inverses of one another.

(d) Let $\mathbf{w} = (5, -3, 1)$. Find $[\mathbf{w}]_B$ and then use Formula (11) to compute $[\mathbf{w}]_S$.

(e) Let $\mathbf{w} = (3, -5, 0)$. Find $[\mathbf{w}]_S$ and then use Formula (12) to compute $[\mathbf{w}]_B$.

## Hint

$P_{B \to S}$ has the $B$ vectors as columns. Then $P_{S \to B} = P_{B \to S}^{-1}$.

## Solution

(a) $P_{B \to S} = \begin{bmatrix} 1 & 2 & 3 \\ 2 & 5 & 3 \\ 1 & 0 & 8 \end{bmatrix}$.

(b) Inverting,
$$P_{S \to B} = \begin{bmatrix} -40 & 16 & 9 \\ 13 & -5 & -3 \\ 5 & -2 & -1 \end{bmatrix}.$$

(c) $P_{B \to S}P_{S \to B} = I_3$.

(d) For $\mathbf{w} = (5,-3,1)$, $[\mathbf{w}]_B = (-239, 77, 30)^T$, and $P_{B \to S}[\mathbf{w}]_B = (5,-3,1)$.

(e) $[\mathbf{w}]_S = (3,-5,0)^T$, and $P_{S \to B}(3,-5,0)^T = (-200, 64, 25)^T$.

## Rubric Notes

Official answer (Answers to Exercises, p. A25): 9. (a) $\begin{bmatrix} 1 & 2 & 3 \\ 2 & 5 & 3 \\ 1 & 0 & 8 \end{bmatrix}$ (e) $[\mathbf{w}]_S = \begin{bmatrix} 3 \\ -5 \\ 0 \end{bmatrix}$, $[\mathbf{w}]_B = \begin{bmatrix} -200 \\ 64 \\ 25 \end{bmatrix}$
