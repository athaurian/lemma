---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q101"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex81"
question_number: 35
question_label: "TF"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice:
  - "true"
  - "false"
  - "true"
  - "false"
  - "true"
  - "true"
  - "false"
  - "false"
  - "true"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 471 / book p. 457)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(i) determine whether the statement is true or false, and justify your answer.

(a) If $T(c_1v_1 + c_2v_2) = c_1T(v_1) + c_2T(v_2)$ for all vectors $v_1$ and $v_2$ in $V$ and all scalars $c_1$ and $c_2$, then $T$ is a linear transformation.

(b) If $v$ is a nonzero vector in $V$, then there is exactly one linear transformation $T : V \to W$ such that $T(-v) = -T(v)$.

(c) There is exactly one linear transformation $T : V \to W$ for which $T(u + v) = T(u - v)$ for all vectors $u$ and $v$ in $V$.

(d) If $v_0$ is a nonzero vector in $V$, then the formula $T(v) = v_0 + v$ defines a linear operator on $V$.

(e) The kernel of a linear transformation is a vector space.

(f) The range of a linear transformation is a vector space.

(g) If $T : P_6 \to M_{22}$ is a linear transformation, then the nullity of $T$ is $3$.

(h) The function $T : M_{22} \to \mathbb{R}$ defined by $T(A) = \det A$ is a linear transformation.

(i) The linear transformation $T : M_{22} \to M_{22}$ defined by
$$T(A) = \begin{bmatrix} 1 & 3 \\ 2 & 6 \end{bmatrix} A$$
has rank $1$.

## Hint

For each statement either prove it from the definitions or produce a counterexample. Recall that nullity plus rank equals the dimension of the domain.

## Solution

(a) True. Taking $v_2 = 0$ and $c_1 = 1$ gives $T(v_1) = T(v_1) + c_2T(0)$ for every $c_2$, so $T(0) = 0$, and then $T(cv) = cT(v)$. Taking $c_1 = c_2 = 1$ gives additivity. These are exactly the two defining properties.

(b) False in general. The identity $T(-v) = -T(v)$ holds for every linear transformation, so all linear maps $V \to W$ satisfy it, not exactly one. For example, when $V = W = \mathbb{R}$ both the zero map and the identity map satisfy it.

(c) True. $T(u + v) = T(u - v)$ means, by linearity, that $T(u) + T(v) = T(u) - T(v)$, hence $2T(v) = 0$ and $T(v) = 0$ for every $v$. So the only such transformation is the zero map.

(d) False. $T(0) = v_0 \ne 0$, while a linear operator must send $0$ to $0$.

(e) True. The kernel is closed under addition and scalar multiplication, and it contains $0$, since $T(0) = 0$.

(f) True. The range is closed under addition and scalar multiplication, and it contains $T(0) = 0$.

(g) False. $T$ can have any rank from $0$ to $4 = \dim(M_{22})$, so its nullity $7 - \operatorname{rank}(T)$ ranges from $3$ to $7$. For instance, the zero transformation has nullity $7$.

(h) False. $\det$ is not additive: for $A = B = I_2$, $\det(A + B) = \det(2I_2) = 4$ while $\det A + \det B = 2$. Also $\det(2A) = 4\det A \ne 2\det A$.

(i) True. $\begin{bmatrix} 1 & 3 \\ 2 & 6 \end{bmatrix}$ has rank $1$, since its second row is twice its first, and $T$ is left multiplication by this matrix followed by nothing else, so $\operatorname{rank}(T) = 1$.
