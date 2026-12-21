---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q200"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.6 (Change of Basis)"
paper_slug: "alin-anton-11e-es46"
question_number: 200
question_label: "8"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q200.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 235)"
rubric_files: []
has_diagram: false
---

## Problem

Let $S$ be the standard basis for $\mathbb{R}^2$, and let $B = \{\mathbf{v}_1, \mathbf{v}_2\}$ be the basis in which $\mathbf{v}_1 = (2, 1)$ and $\mathbf{v}_2 = (-3, 4)$.

(a) Find the transition matrix $P_{B \to S}$ by inspection.

(b) Use Formula (14) to find the transition matrix $P_{S \to B}$.

(c) Confirm that $P_{B \to S}$ and $P_{S \to B}$ are inverses of one another.

(d) Let $\mathbf{w} = (5, -3)$. Find $[\mathbf{w}]_B$ and then use Formula (11) to compute $[\mathbf{w}]_S$.

(e) Let $\mathbf{w} = (3, -5)$. Find $[\mathbf{w}]_S$ and then use Formula (12) to compute $[\mathbf{w}]_B$.

## Hint

$P_{B \to S}$ has the basis vectors of $B$ as its columns.

## Solution

(a) $P_{B \to S} = \begin{bmatrix} 2 & -3 \\ 1 & 4 \end{bmatrix}$.

(b) Inverting,
$$P_{S \to B} = \begin{bmatrix} 4/11 & 3/11 \\ -1/11 & 2/11 \end{bmatrix}.$$

(c) The product of the two matrices is $I_2$.

(d) $[\mathbf{w}]_B = (1, -1)^T$ for $\mathbf{w} = (5,-3)$, and $P_{B \to S}[\mathbf{w}]_B = (5,-3) = [\mathbf{w}]_S$.

(e) $[\mathbf{w}]_S = (3,-5)^T$, and $P_{S \to B}(3,-5)^T = (-3/11, -13/11)^T = [\mathbf{w}]_B$.
