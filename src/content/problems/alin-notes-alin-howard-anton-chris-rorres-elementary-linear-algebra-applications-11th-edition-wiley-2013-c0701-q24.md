---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q24"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.19 (Warps and Morphs)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-ex1019"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 719 / book p. 705)"
rubric_files: []
has_diagram: false
---

## Problem

(a) Let $\mathbf{a}$ and $\mathbf{b}$ be linearly independent vectors in the plane. Show that if $c_1$ and $c_2$ are nonnegative numbers such that $c_1+c_2 = 1$, then the vector $c_1\mathbf{a}+c_2\mathbf{b}$ lies on the line segment connecting the tips of the vectors $\mathbf{a}$ and $\mathbf{b}$.

(b) Let $\mathbf{a}$ and $\mathbf{b}$ be linearly independent vectors in the plane. Show that if $c_1$ and $c_2$ are nonnegative numbers such that $c_1+c_2 \le 1$, then the vector $c_1\mathbf{a}+c_2\mathbf{b}$ lies in the triangle connecting the origin and the tips of the vectors $\mathbf{a}$ and $\mathbf{b}$. [Hint: First examine the vector $c_1\mathbf{a}+c_2\mathbf{b}$ multiplied by the scale factor $1/(c_1+c_2)$.]

(c) Let $\mathbf{v}_1$, $\mathbf{v}_2$, and $\mathbf{v}_3$ be noncollinear points in the plane. Show that if $c_1$, $c_2$, and $c_3$ are nonnegative numbers such that $c_1+c_2+c_3 = 1$, then the vector $c_1\mathbf{v}_1+c_2\mathbf{v}_2+c_3\mathbf{v}_3$ lies in the triangle connecting the tips of the three vectors. [Hint: Let $\mathbf{a} = \mathbf{v}_1-\mathbf{v}_3$ and $\mathbf{b} = \mathbf{v}_2-\mathbf{v}_3$, and then use Equation (1) and part (b) of this exercise.]

## Hint

For (a), write $c_1\mathbf{a}+c_2\mathbf{b} = \mathbf{a} + c_2(\mathbf{b}-\mathbf{a})$ with $c_2 \in [0,1]$. For (b), scale to the segment case. For (c), translate by $\mathbf{v}_3$ and apply (b).

## Solution

(a) Since $c_1 = 1-c_2$ and $c_2 \in [0,1]$,
$$c_1\mathbf{a}+c_2\mathbf{b} = (1-c_2)\mathbf{a}+c_2\mathbf{b} = \mathbf{a}+c_2(\mathbf{b}-\mathbf{a}).$$
As $c_2$ runs over $[0,1]$, this traces exactly the line segment from $\mathbf{a}$ (at $c_2=0$) to $\mathbf{b}$ (at $c_2=1$). The vectors are linearly independent, so $\mathbf{a} \ne \mathbf{b}$ and the segment is nondegenerate.

(b) If $c_1+c_2 = 0$ then $c_1 = c_2 = 0$ and the vector is $\mathbf{0}$, the origin. Otherwise let $s = c_1+c_2 \in (0,1]$ and write
$$c_1\mathbf{a}+c_2\mathbf{b} = s\left( \frac{c_1}{s}\mathbf{a}+\frac{c_2}{s}\mathbf{b} \right).$$
The coefficients $c_1/s$ and $c_2/s$ are nonnegative and sum to $1$, so by (a) the vector in parentheses lies on the segment from $\mathbf{a}$ to $\mathbf{b}$. Multiplying by $s \in [0,1]$ places the result on the segment from the origin to that point, which lies inside the triangle with vertices $\mathbf{0}$, $\mathbf{a}$, $\mathbf{b}$.

(c) Let $\mathbf{a} = \mathbf{v}_1-\mathbf{v}_3$ and $\mathbf{b} = \mathbf{v}_2-\mathbf{v}_3$, which are linearly independent because the three points are noncollinear. Then
$$c_1\mathbf{v}_1+c_2\mathbf{v}_2+c_3\mathbf{v}_3 = \mathbf{v}_3 + c_1(\mathbf{v}_1-\mathbf{v}_3)+c_2(\mathbf{v}_2-\mathbf{v}_3) = \mathbf{v}_3+c_1\mathbf{a}+c_2\mathbf{b},$$
using $c_3 = 1-c_1-c_2$. Since $c_1, c_2 \ge 0$ and $c_1+c_2 \le 1$, part (b) shows that $c_1\mathbf{a}+c_2\mathbf{b}$ lies in the triangle with vertices $\mathbf{0}$, $\mathbf{a}$, $\mathbf{b}$. Translating by $\mathbf{v}_3$ gives exactly the triangle with vertices $\mathbf{v}_3$, $\mathbf{v}_1$, $\mathbf{v}_2$, so $c_1\mathbf{v}_1+c_2\mathbf{v}_2+c_3\mathbf{v}_3$ lies in it.
