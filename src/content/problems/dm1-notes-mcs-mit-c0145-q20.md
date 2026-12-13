---
id: "dm1-notes-mcs-mit-c0145-q20"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 5 Problems (Induction and Strong Induction)"
paper_slug: "mcs-ch5"
question_number: 20
question_label: "5.20"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "propositional-logic"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0145-q20.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (pp. 172-173)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Source figures 5.13, 5.14 and 5.15 are not reproduced (text-only extraction)."
references:
  - kind: figure
    label: Figure 5.13
    source: md_01/refs/mcs_mit.pdf
  - kind: figure
    label: Figure 5.14
    source: md_01/refs/mcs_mit.pdf
  - kind: figure
    label: Figure 5.15
    source: md_01/refs/mcs_mit.pdf
    page: 173
    excerpt: "Figure 5.15. So the 4-bit AND-circuit in Figure 5.14 is a depth-2 circuit. A depth-1 circuit is defined simply to be a single AND-gate. (b) Let gate#.n/ be the number of AND-gates in a depth-n circuit. Prove by induction that gate#.n/ D 2n 1 (5.20) for all n \x15 1."

---

## Problem

**Problem 5.20.** A $k$-bit AND-circuit is a digital circuit that has $k$ 0-1 valued inputs $d_0, d_1, \ldots, d_{k-1}$ and one 0-1-valued output variable whose value will be

$$d_0 \text{ AND } d_1 \text{ AND } \cdots \text{ AND } d_{k-1}.$$

$\text{OR}$-circuits are defined in the same way, with "$\text{OR}$" replacing "$\text{AND}$".

(a) Suppose we want an OR-circuit but only have a supply of AND-circuits and some NOT-gates ("inverters") that have one 0-1 valued input and one 0-1 valued output. We can turn an AND-circuit into an OR-circuit by attaching a NOT-gate to each input of the AND-circuit and also attaching a NOT-gate to the output of the AND-circuit. This is illustrated in Figure 5.13. Briefly explain why this works.

Large digital circuits are built by connecting together smaller digital circuits as components. One of the most basic components is a two-input/one-output AND-gate that produces an output value equal to the AND of its two input values. So according the definition in part (a), a single AND-gate is a 1-bit AND-circuit.

We can build up larger AND-circuits out of a collection of AND-gates in several ways. For example, one way to build a 4-bit AND-circuit is to connect three AND-gates as illustrated in Figure 5.14.

More generally, a depth-$n$ tree-design AND-circuit, "depth-$n$ circuit" for short, has $2^n$ inputs and is built from two depth-$(n-1)$ circuits by using the outputs of the two depth-$(n-1)$ circuits as inputs to a single AND-gate. This is illustrated in Figure 5.15. So the 4-bit AND-circuit in Figure 5.14 is a depth-2 circuit. A depth-1 circuit is defined simply to be a single AND-gate.

(b) Let $\mathrm{gate}\#(n)$ be the number of AND-gates in a depth-$n$ circuit. Prove by induction that

$$\mathrm{gate}\#(n) = 2^n - 1 \qquad (5.20)$$

for all $n \ge 1$.

## Hint

For (a) use one of De Morgan's laws. For (b), a depth-$(n+1)$ circuit is two depth-$n$ circuits plus one new AND-gate.

## Solution

(a) By De Morgan's law,

$$\text{NOT}\bigl(\text{NOT}(d_0) \text{ AND } \cdots \text{ AND } \text{NOT}(d_{k-1})\bigr) = d_0 \text{ OR } \cdots \text{ OR } d_{k-1}.$$

Inverting every input and then inverting the AND of the inverted inputs therefore yields exactly the OR of the original inputs.

(b) Proof by induction on $n$. The induction hypothesis $P(n)$ is equation (5.20).

**Base case** ($n = 1$). A depth-1 circuit is a single AND-gate, so $\mathrm{gate}\#(1) = 1 = 2^1 - 1$.

**Inductive step.** Assume $P(n)$. A depth-$(n+1)$ circuit consists of two depth-$n$ circuits whose outputs feed one additional AND-gate. Hence

$$\mathrm{gate}\#(n+1) = 2\,\mathrm{gate}\#(n) + 1 = 2(2^n - 1) + 1 = 2^{n+1} - 1,$$

which is $P(n+1)$.

By induction $P(n)$ holds for all $n \ge 1$. $\square$
