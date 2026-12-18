---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q109"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s52"
question_number: 24
question_label: "24*"
points: null
language: "en"
topics:
  - "strong-induction"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 364)"
rubric_files: []
references:
  - kind: problem
    label: Exercise 64
    source: Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 364
  - kind: section
    label: Section 3.1
    source: Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 224
    excerpt: 3.1 Algorithms 3.2 The Growth of Functions 3.3 Complexity of Algorithms
has_diagram: false
has_illegible: false
---

## Problem

A stable assignment, defined in the preamble to Exercise 64 in Section 3.1, is called optimal for suitors if no stable assignment exists in which a suitor is paired with a suitee whom this suitor prefers to the person to whom this suitor is paired in this stable assignment. Use strong induction to show that the deferred acceptance algorithm produces a stable assignment that is optimal for suitors.

## Hint

In the deferred acceptance algorithm each suitor proposes in order of preference until accepted. Prove by strong induction on the proposals that if a suitee rejects a suitor, then no stable assignment pairs them: she is holding a suitor she prefers, who will never end up with anyone worse than her.

## Solution

In the deferred acceptance algorithm, suitors propose in their preference order, and each suitee tentatively keeps her most preferred proposer, rejecting the others. The output is stable and optimal for suitors.

**Claim (rejection lemma).** If a suitee $s$ rejects a suitor $p$, then no stable assignment pairs $p$ with $s$.

**Proof of the claim.** $s$ rejects $p$ at a moment when she holds a proposal from a suitor $p'$ she prefers to $p$, or later rejects $p$ for such a $p'$ (proposals only replace by better ones from her point of view). Suppose, for contradiction, that a stable assignment $M$ pairs $p$ with $s$. Consider the first rejection in the algorithm among all pairs that some stable assignment pairs. $p'$ is paired in $M$ with some suitee $s' \neq s$. Since $p'$ proposed to $s$ and was accepted (tentatively), and $p'$ proposes in preference order, $p'$ prefers $s$ to $s'$ (his proposal to $s$ comes before any to $s'$... if he proposed to $s'$ earlier, then $s'$ rejected him earlier, contradicting minimality). Then in $M$, $p'$ prefers $s$ over his assigned $s'$ and $s$ prefers $p'$ over $p$ (her assigned), contradicting stability of $M$. Hence the claim holds.

**Induction.** Order the rejections. By strong induction each rejected pair can never occur in a stable assignment. Hence for each suitor, every suitee who rejected him is impossible in a stable assignment, and he ends with the best suitee among those who never rejected him. Any stable assignment must give each suitor someone who never rejected him (else it would contain a rejected pair). Since his final partner is his most preferred among these, no stable assignment gives him someone he prefers: the algorithm's output is optimal for suitors.

**Stability.** The output is a perfect matching: every suitor is eventually accepted (else he would propose to all suitees and the last one would never reject him), and each suitee holds one proposal. It is stable: if $p$ prefers $s$ to his partner, then $s$ rejected $p$ at some point, so she holds someone she prefers to $p$, i.e., she does not prefer $p$ to her partner. No blocking pair exists.
