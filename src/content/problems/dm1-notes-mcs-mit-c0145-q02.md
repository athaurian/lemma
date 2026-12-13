---
id: "dm1-notes-mcs-mit-c0145-q02"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 5 Problems (Induction and Strong Induction)"
paper_slug: "mcs-ch5"
question_number: 2
question_label: "5.2"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (pp. 162-163)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Source figures 5.7 and 5.8 are not reproduced (text-only extraction)."
references:
  - kind: figure
    label: figure 5.3
    source: md_01/refs/mcs_mit.pdf
    page: 151
    excerpt: "Figure 5.3 A tiling using L-shaped tiles for n D 2 with Bill in a center square. center isn’t much help in tiling a larger courtyard with Bill in the center. We haven’t figured out how to bridge the gap between P .n/ and P .n C 1/. So if we’re going to prove Theorem 5.1.2 by induction, we’re going to need some other induction hypothesis than simply the statement about n that we’re trying to prove. When this happens, your first fallback should be to look for a stronger induction hypothesis; that is, one which implies your previous hypothesis. For example, we could make P .n/ the proposition that for every location of Bill in a 2n \x02 2n courtyard, there exists a tiling of the remainder."
  - kind: figure
    label: Figure 5.8
    source: md_01/refs/mcs_mit.pdf
    page: 163
    excerpt: "Figure 5.8 The induction hypothesis for the false theorem. Bill (B in the diagram below). Place a temporary Bill (X in the diagram) in each of the three squares lying near this quadrant as shown in Figure 5.8. We can tile each of the four quadrants by the induction assumption. Replacing the three temporary Bills with a single offset tile completes the job. This proves that P .n/ implies P .n C 1/ for all n \x15 0. Thus P .m/ is true for all m 2 N, and the ability to place Bill in the center of the courtyard follows as a special case where we put Bill in a central square. \x04"

---

## Problem

**Problem 5.2.** Frank Gehry has changed his mind. Instead of the L-shaped tiles shown in figure 5.3, he wants to use an odd offset pattern of tiles (or its mirror-image reflection), as shown in 5.7. To prove this is possible, he uses reasoning similar to the proof in 5.1.5. However, unlike the proof in the text, this proof is flawed. Which part of the proof below contains a logical error?

**False Claim.** The proof is by induction. Let $P(n)$ be the proposition that for every location of Bill in a $2^n \times 2^n$ courtyard, there exists a tiling of the remainder with the offset tile pattern.

**False proof.**

*Base case:* $P(0)$ is true because Bill fills the whole courtyard.

*Inductive step:* Assume that $P(n)$ is true for some $n \ge 0$, that is, for every location of Bill in a $2^n \times 2^n$ courtyard, there exists a tiling of the remainder. Divide the $2^{n+1} \times 2^{n+1}$ courtyard into four quadrants, each $2^n \times 2^n$. One quadrant contains Bill ($B$ in the diagram below). Place a temporary Bill ($X$ in the diagram) in each of the three squares lying near this quadrant as shown in Figure 5.8.

We can tile each of the four quadrants by the induction assumption. Replacing the three temporary Bills with a single offset tile completes the job. This proves that $P(n)$ implies $P(n+1)$ for all $n \ge 0$. Thus $P(m)$ is true for all $m \in \mathbb{N}$, and the ability to place Bill in the center of the courtyard follows as a special case where we put Bill in a central square. $\square$

## Hint

Compare the shape of the three temporary Bill squares with the shape of one offset tile.

## Solution

The error is in the step "Replacing the three temporary Bills with a single offset tile completes the job." The proof never establishes that the three squares marked $X$ are exactly the shape of one offset tile.

In the L-shaped case of the text, the three central squares outside Bill's quadrant do form an L, which is precisely the L-shaped tile. The offset tile is a different, offset shape (or its mirror image), so in general it cannot cover those three squares. Consequently the argument does not prove $P(n+1)$ from $P(n)$, and the induction collapses at that step.
