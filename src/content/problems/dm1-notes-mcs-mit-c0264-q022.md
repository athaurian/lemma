---
id: "dm1-notes-mcs-mit-c0264-q022"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 22
question_label: "7.22"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 280-282 / book pp. 272-274)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "Figures 7.9-7.11 illustrate the DET subdivision, the subtriangles and the three-triangle trapezoid. They were extracted from the original PDF content (Figure 7.9 is an embedded image and Figures 7.10-7.11 are SVG regions of PDF page 281) rather than recreated. The tiling arguments use the standard triangular grid."
references:
  - kind: problem
    label: Problem 5.10
    id: dm1-notes-mcs-mit-c0145-q10
  - kind: figure
    label: Figure 7.9
    source: md_01/refs/mcs_mit.pdf
    page: 280
    excerpt: "Figure 7.9 DET T 0 from Four Copies of DET T Problem 7.22. Divided Equilateral Triangles (DETs) were defined in Problem 5.10 as follows: \x0F Base case: An equilateral triangle with unit length sides is a DET whose only subtriangle is itself. \x0F If T WWD is a DET, then the equilateral triangle T 0 built out of four copies of T as shown in Figure 7.9 is also a DET, and the subtriangles of T 0 are exactly the subtriangles of each of the copies of T ."
  - kind: figure
    label: Figure 7.10
    source: md_01/refs/mcs_mit.pdf
  - kind: figure
    label: Figure 7.11
    source: md_01/refs/mcs_mit.pdf
    page: 281
    excerpt: 'Figure 7.11 Trapezoid from Three Triangles (c) In tiling a large square using L-shaped blocks as described in Section 5.1.5, there was a tiling with any single subsquare removed. Part (b) indicates that trapezoidtilings are possible for DETs with a non-corner subtriangle removed, so it’s natural to make the mistaken guess that DETs have a corresponding property: False Claim. A DET with any single subtriangle removed can be trapezoid-tiled. We can try to prove the claim by structural induction as in part (a). Bogus proof. The claim holds vacuously in the base case of a DET with a single subtriangle.'
  - kind: section
    label: Section 5.1.5
    source: md_01/refs/mcs_mit.pdf

---

## Problem

Divided Equilateral Triangles (DETs) were defined in Problem 5.10 as follows:

- Base case: An equilateral triangle with unit length sides is a DET whose only subtriangle is itself.

- If $T := \triangle$ is a DET, then the equilateral triangle $T'$ built out of four copies of $T$ as shown in Figure 7.9 is also a DET, and the subtriangles of $T'$ are exactly the subtriangles of each of the copies of $T$.

![Equilateral triangle built from four copies of a smaller equilateral triangle](/diagrams/dm1-notes-mcs-mit-c0264-q022-fig1.png)

Note that "subtriangles" correspond to unit subtriangles as illustrated in Figure 7.10. The four large triangles from which a new triangle is made are not subtriangles (unless the side length is two).

![Unit subtriangles of a DET with the middle subtriangles on the left edge marked](/diagrams/dm1-notes-mcs-mit-c0264-q022-fig2.svg)

Properties of DETs were proved earlier by induction on the length of a side of the triangle. Recognizing that the definition of DETs is recursive, we can instead prove properties of DETs by structural induction.

(a) Prove by structural induction that a DET with one of its corner subtriangles removed can be tiled with trapezoids built out of three subtriangles as in Figure 7.11.

![Trapezoid built from three subtriangles](/diagrams/dm1-notes-mcs-mit-c0264-q022-fig3.svg)

(b) Explain why a DET with a middle triangle removed from one side can also be tiled by trapezoids. (If the side length is even, there are two "middle" subtriangles on each side. The middle subtriangles on the left hand edge are colored red in Figure 7.10.)

(c) In tiling a large square using L-shaped blocks as described in Section 5.1.5, there was a tiling with any single subsquare removed. Part (b) indicates that trapezoid-tilings are possible for DETs with a non-corner subtriangle removed, so it's natural to make the mistaken guess that DETs have a corresponding property:

False Claim. A DET with any single subtriangle removed can be trapezoid-tiled.

We can try to prove the claim by structural induction as in part (a).

Bogus proof. The claim holds vacuously in the base case of a DET with a single subtriangle.

Now let $T'$ be a DET made of four copies of a DET $T$, and suppose we remove an arbitrary subtriangle from $T'$.

The removed subtriangle must be a subtriangle of one of the copies of $T$. The copies are the same, so for definiteness we assume the subtriangle was removed from copy 1. Then by structural induction hypothesis, copy 1 can be trapezoid-tiled, and then the other three copies of $T$ can be trapezoid-tiled exactly as in the solution to part (a). This yields a complete trapezoid-tiling of $T'$ with the arbitrary subtriangle removed.

We conclude by structural induction that any DET with any subtriangle removed can be trapezoid-tiled. $\blacksquare$

What's wrong with the proof?
Hint: Find a counter-example, and show where the proof breaks down.

(We don't know if there is a simple characterization of exactly which subtriangles can be removed to allow a trapezoid tiling.)

## Hint

For (a), strengthen the induction: the region left after removing a corner unit is one tileable copy (by the induction hypothesis) plus a trapezoid of three copies, and a trapezoid of scale $2^k$ splits into basic three-triangle trapezoids. For (b), a middle unit of a side is a corner unit of one of the corner copies. For (c), look at the side-2 DET and the middle subtriangle, and check whether the induction hypothesis applies to the removed subtriangle.

## Solution

Recall: a DET of side $2^k$ has $4^k$ unit subtriangles, and a DET of side $2n$ is four copies of a DET $T$ of side $n$.

Auxiliary lemma. For every $m \ge 1$ the trapezoid with bases $m$ and $2m$ (three copies of a side-$m$ triangle) can be tiled by three-triangle trapezoids. Proof: for $m = 1$ it is one trapezoid, and a trapezoid of scale $2m$ splits into four trapezoids of scale $m$ (the standard self-similar subdivision of the triangular grid), so by induction it splits into $4^k$ basic trapezoids for $m = 2^k$.

(a) Strengthened claim: for every DET $T$ and every corner unit subtriangle $c$ of $T$, the region $T \setminus c$ is trapezoid-tileable. Structural induction on $T$.

Base case: $T$ is a unit triangle. Removing its only subtriangle leaves the empty region, tiled by zero trapezoids.

Constructor case: $T'$ is four copies of $T$, of side $2n$. A corner unit $c$ of $T'$ lies in a corner copy $C_1$, and $c$ is a corner unit of $C_1$. By the induction hypothesis, $C_1 \setminus c$ is trapezoid-tileable. The other three copies form the trapezoid of scale $n$ with bases $n$ and $2n$, tileable by the lemma. Together the two tilings cover $T' \setminus c$.

(b) A middle unit subtriangle of a side of $T'$ (side $2n$) is a corner unit of one of the corner copies $C_1$: the side of $T'$ is split into its $n$ left units from one copy and $n$ right units from the other, so the two middle units are the innermost units of those copies. Removing it leaves $C_1$ minus a corner unit, tileable by part (a) applied to the smaller DET $C_1$, plus the trapezoid formed by the other three copies, tileable by the lemma. (For the base DET of side 1 the only subtriangle is both corner and middle, and removing it leaves the empty region.)

(c) The induction hypothesis in the bogus proof applies only when the removed subtriangle is a corner subtriangle of copy 1, but the removed subtriangle may be any unit of copy 1. Counterexample: the DET of side 2 (four unit subtriangles) with its middle (inverted) subtriangle removed. The remaining three unit triangles meet only at vertices, so they do not form a tileable trapezoid region. In the bogus proof, the induction hypothesis cannot be applied to that middle subtriangle, since it is not a corner subtriangle of the copy that contains it.
