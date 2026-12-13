---
id: "dm1-notes-mcs-mit-c0111-q038"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 4 Problems"
paper_slug: "mcs-2018-ch4"
question_number: 38
question_label: "4.38"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0111-q038.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 143)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Assume $f: A \to B$ is total function, and $A$ is finite. Replace the ? with one of $\le, =, \ge$ to produce the strongest correct version of the following statements:

(a) $|f(A)| \mathrel{?} |B|$.

(b) If $f$ is a surjection, then $|A| \mathrel{?} |B|$.

(c) If $f$ is a surjection, then $|f(A)| \mathrel{?} |B|$.

(d) If $f$ is an injection, then $|f(A)| \mathrel{?} |A|$.

(e) If $f$ is a bijection, then $|A| \mathrel{?} |B|$.

## Hint

The image $f(A)$ is a subset of $B$, and for an injection $A$ and $f(A)$ are in bijection. For a surjection $f(A) = B$.

## Solution

(a) $\boxed{|f(A)| \le |B|}$, because $f(A) \subseteq B$. It is not always $=$ since $f$ need not be surjective.

(b) $\boxed{|A| \ge |B|}$, because a surjection from $A$ onto $B$ means every element of $B$ receives at least one arrow and every element of $A$ sends at most one, so there are at most $|A|$ arrows but at least $|B|$ of them. It is not always $=$ since $A$ may be larger.

(c) $\boxed{|f(A)| = |B|}$, because $f$ surjective means $f(A) = B$. This is the strongest possible.

(d) $\boxed{|f(A)| = |A|}$, because an injection is a bijection from $A$ onto its image.

(e) $\boxed{|A| = |B|}$, because a bijection is in particular a surjection and an injection, combining (b) and (d).

## Rubric Notes

(No rubric exists for this unit.)
