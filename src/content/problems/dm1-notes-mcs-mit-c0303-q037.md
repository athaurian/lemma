---
id: "dm1-notes-mcs-mit-c0303-q037"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 37
question_label: "8.37"
points: null
language: "en"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 340 / book p. 332)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: theorem
    label: Theorem 8.3.2
    source: md_01/refs/mcs_mit.pdf
    page: 322
    excerpt: 'Theorem 8.3.2. The class Recset of recursive sets is the same as the class of all sets. Proof. Everything in Recset is a set by definition, so we need only show that every set is in Recset. Suppose to the contrary that a set S is not in Recset. So S must have an element N0 that is not in Recset, since otherwise S would by definition be in Recset. Likewise, N0 must have an element N1 that is not in Recset, and N1 must have an element N2 that is not in Recset, and so on. So we have an infinite sequence S 3 N0 3 N1 3 N2 3 : : : : Therefore the set8 T WWD fS; N0 ; N1 ; N2 ; : : :g has no member-minimal element, in violation of Foundation.'

---

## Problem

We know that every pure set is a recursive set Recset Theorem 8.3.2, so why we can't dispense with the axioms of set theory (ZFC) and just use the recursive definition to define sets?

## Hint

Look at what the recursive definition quantifies over, and which axiom Theorem 8.3.2 uses.

## Solution

The recursive definition of Recset is
$$ \text{Base: } \emptyset \in \text{Recset}, \qquad \text{Constructor: if } S \text{ is a nonempty set of Recset's, then } S \in \text{Recset}. $$
It cannot replace ZFC for three reasons.

- It is circular as a foundation. The constructor step quantifies over "a nonempty set of Recset's", so it already assumes a universe of sets and the operation that forms sets of sets. A definition that presupposes sets cannot define what a set is.
- Theorem 8.3.2 that every set is in Recset uses the Foundation axiom, which is itself one of the ZFC axioms. Without Foundation the claim can fail, so the recursive definition does not stand on its own.
- ZFC does more than sort sets into Recset. The other axioms of ZFC assert that particular sets exist. The recursive definition generates no new sets beyond those already present in the universe.

So the recursive definition describes a property that all pure sets share, assuming Foundation, but it does not replace the axioms that say which sets exist.
