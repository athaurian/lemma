---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q104"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s52"
question_number: 19
question_label: "19*"
points: null
language: "en"
topics:
  - "strong-induction"
  - "sets"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 363)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: lemma
    label: Lemma 1
    source: Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 363

---

## Problem

Pick's theorem says that the area of a simple polygon $P$ in the plane with vertices that are all lattice points (that is, points with integer coordinates) equals $I(P) + B(P)/2 - 1$, where $I(P)$ and $B(P)$ are the number of lattice points in the interior of $P$ and on the boundary of $P$, respectively. Use strong induction on the number of vertices of $P$ to prove Pick's theorem. [Hint: For the basis step, first prove the theorem for rectangles, then for right triangles, and finally for all triangles by noting that the area of a triangle is the area of a larger rectangle containing it with the areas of at most three triangles subtracted. For the inductive step, take advantage of Lemma 1.]

## Hint

Prove the gluing lemma first: if a lattice polygon is split by a diagonal through $m$ lattice points into $Q$ and $R$, then $I = I_Q + I_R + (m-2)$ and $B = B_Q + B_R - 2m + 2$, so Pick for two of the three polygons implies it for the third. Then check rectangles, right triangles (using $\gcd$ for the hypotenuse), and general triangles, and finish with strong induction via an interior diagonal.

## Solution

Write $A(P)$ for the area of a lattice polygon.

**Gluing lemma.** Suppose $P = Q \cup R$, where $Q$ and $R$ are lattice polygons whose intersection is a common edge segment containing $m$ lattice points. Then
$$A(P) = A(Q) + A(R), \qquad I(P) = I(Q) + I(R) + (m-2), \qquad B(P) = B(Q) + B(R) - 2m + 2.$$
The first is additivity of area. An interior lattice point of $P$ is interior to exactly one of $Q, R$, or lies on the shared segment, and the shared segment has $m-2$ interior lattice points, giving the second. For the third, the shared segment is counted in both $B(Q)$ and $B(R)$, but its $m-2$ interior points are not on the boundary of $P$, and its two endpoints are counted twice while they are two of the vertices of $P$.

Consequently, if $\mathrm{Pick}$ holds for two of $P, Q, R$ it holds for the third: for instance
$$\left(I(Q) + \frac{B(Q)}{2} - 1\right) + \left(I(R) + \frac{B(R)}{2} - 1\right) = I(P) - (m-2) + \frac{B(P) + 2m - 2}{2} - 2 = I(P) + \frac{B(P)}{2} - 1.$$

**Basis cases.**

*Rectangles.* For an axis-aligned $w \times h$ rectangle with lattice corners, $A = wh$, $I = (w-1)(h-1)$, $B = 2w + 2h$, and $(w-1)(h-1) + (w+h) - 1 = wh$.

*Right triangles.* Let $T$ be a right triangle with lattice vertices and legs $w, h$ along the axes. Its hypotenuse contains $g + 1$ lattice points, $g = \gcd(w,h)$. The bounding rectangle is split by the hypotenuse into two copies of $T$, so $(w-1)(h-1) = 2I(T) + (g-1)$ and $B(T) = w + h + g$. Hence
$$I(T) + \frac{B(T)}{2} - 1 = \frac{(w-1)(h-1) - (g-1) + w + h + g}{2} - 1 = \frac{wh}{2} = A(T).$$

*Triangles.* Put a lattice triangle $T$ in its axis-aligned bounding rectangle $R$. Since the vertices are lattice points, $R$ is a lattice rectangle, and the complement of $T$ in $R$ decomposes into at most three lattice right triangles (the corner pieces). Pick holds for $R$ and for each right triangle, and the gluing lemma (applied in reverse, one piece at a time) gives Pick for $T$.

**Inductive step.** Let $P$ be a lattice simple polygon with $n \ge 4$ vertices and assume Pick's theorem for all lattice polygons with fewer than $n$ vertices. By Lemma 1 of Section 5.2, $P$ has an interior diagonal, which splits $P$ into lattice polygons $Q$ and $R$ with $s$ and $t$ sides, where $3 \le s, t \le n-1$. Pick holds for $Q$ and $R$ by the inductive hypothesis, and then for $P$ by the gluing lemma.

**Conclusion.** By strong induction on the number of vertices, Pick's theorem holds for every lattice simple polygon.
