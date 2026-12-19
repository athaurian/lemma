---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q126"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.3 Representing Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 126
question_label: "Exercise 35"
points: null
language: "en"
topics:
  - "relations"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 618 / book p. 597)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that if $M_R$ is the matrix representing the relation $R$, then $M_R^{[n]}$ is the matrix representing the relation $R^n$.

## Hint

Induct on $n$, using that Boolean matrix multiplication corresponds to composing the relations.

## Solution

Here $M_R^{[n]}$ denotes the $n$-fold Boolean product $M_R \odot M_R \odot \cdots \odot M_R$, and $R^n = R \circ R \circ \cdots \circ R$ with $n$ factors. Prove by induction on $n$ that $M_R^{[n]}$ is the matrix of $R^n$.

Base case: $M_R^{[1]} = M_R$, the matrix of $R^1 = R$.

Inductive step: assume $M_R^{[n]}$ is the matrix of $R^n$. For relations $S$ on $A \times B$ and $T$ on $B \times C$, the matrix of the composition $T \circ S$ is $M_{T \circ S} = M_S \odot M_T$, since $(a, c) \in T \circ S$ exactly when some $b$ satisfies $(a, b) \in S$ and $(b, c) \in T$. Taking $S = R^n$ and $T = R$ gives

$$M_{R \circ R^n} = M_R^{[n]} \odot M_R = M_R^{[n+1]},$$

and $R \circ R^n = R^{n+1}$. Hence $M_R^{[n+1]}$ is the matrix of $R^{n+1}$.

Concretely, the $(i, j)$ entry of $M_R^{[n+1]}$ is $1$ exactly when $(M_R^{[n]})_{ik} = 1$ and $(M_R)_{kj} = 1$ for at least one $k$, that is, exactly when $(i, k) \in R^n$ and $(k, j) \in R$ for at least one $k$, which is exactly $(i, j) \in R^{n+1}$. The induction covers every $n \ge 1$.
