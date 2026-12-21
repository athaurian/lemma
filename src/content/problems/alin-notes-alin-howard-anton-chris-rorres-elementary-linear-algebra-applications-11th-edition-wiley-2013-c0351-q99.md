---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q99"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.1, Exercise Set 6.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es61"
question_number: 49
question_label: "TF"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 368 / book p. 354)"
rubric_files: []
has_diagram: false
---

## Problem

True-False Exercises

TF. In parts (a)–(g) determine whether the statement is true or false, and justify your answer.

(a) The dot product on $R^2$ is an example of a weighted inner product.

(b) The inner product of two vectors cannot be a negative real number.

(c) $\langle \mathbf{u}, \mathbf{v} + \mathbf{w} \rangle = \langle \mathbf{v}, \mathbf{u} \rangle + \langle \mathbf{w}, \mathbf{u} \rangle$.

(d) $\langle k\mathbf{u}, k\mathbf{v} \rangle = k^2\langle \mathbf{u}, \mathbf{v} \rangle$.

(e) If $\langle \mathbf{u}, \mathbf{v} \rangle = 0$, then $\mathbf{u} = \mathbf{0}$ or $\mathbf{v} = \mathbf{0}$.

(f) If $\|\mathbf{v}\|^2 = 0$, then $\mathbf{v} = \mathbf{0}$.

(g) If $A$ is an $n \times n$ matrix, then $\langle \mathbf{u}, \mathbf{v} \rangle = A\mathbf{u} \cdot A\mathbf{v}$ defines an inner product on $R^n$.

## Hint

For each statement, either derive it from the inner product axioms or give a counterexample. For (e), think of perpendicular nonzero vectors, and for (g), think about which matrices generate an inner product.

## Solution

(a) True. The dot product is the weighted inner product with weights $w_1 = w_2 = 1$, since $u_1v_1 + u_2v_2 = 1 \cdot u_1v_1 + 1 \cdot u_2v_2$.

(b) False. In $R^2$ with the Euclidean inner product, $\mathbf{u} = (1, 0)$ and $\mathbf{v} = (-1, 0)$ give $\langle \mathbf{u}, \mathbf{v} \rangle = -1 < 0$.

(c) True. By additivity in the second argument, $\langle \mathbf{u}, \mathbf{v} + \mathbf{w} \rangle = \langle \mathbf{u}, \mathbf{v} \rangle + \langle \mathbf{u}, \mathbf{w} \rangle$, and by symmetry this equals $\langle \mathbf{v}, \mathbf{u} \rangle + \langle \mathbf{w}, \mathbf{u} \rangle$.

(d) True. By Axiom 3, $\langle k\mathbf{u}, k\mathbf{v} \rangle = k\langle \mathbf{u}, k\mathbf{v} \rangle$. Also, by symmetry and Axiom 3, $\langle \mathbf{u}, k\mathbf{v} \rangle = \langle k\mathbf{v}, \mathbf{u} \rangle = k\langle \mathbf{v}, \mathbf{u} \rangle = k\langle \mathbf{u}, \mathbf{v} \rangle$. Hence $\langle k\mathbf{u}, k\mathbf{v} \rangle = k^2\langle \mathbf{u}, \mathbf{v} \rangle$.

(e) False. In $R^2$ with the Euclidean inner product, take $\mathbf{u} = (1, 0)$ and $\mathbf{v} = (0, 1)$. Then $\langle \mathbf{u}, \mathbf{v} \rangle = 0$ but neither vector is $\mathbf{0}$.

(f) True. $\|\mathbf{v}\|^2 = \langle \mathbf{v}, \mathbf{v} \rangle = 0$, and Axiom 4 says $\langle \mathbf{v}, \mathbf{v} \rangle = 0$ only when $\mathbf{v} = \mathbf{0}$.

(g) False. The formula defines an inner product only when $A$ is invertible (Exercise 47). For example, with $A = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$, $\langle \mathbf{v}, \mathbf{v} \rangle = 0$ for every $\mathbf{v}$, so Axiom 4 fails.
