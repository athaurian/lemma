---
id: "dm1-notes-mcs-mit-c0663-q01"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Problems (Cardinality Rules)"
paper_slug: "mcs-2018-ch15"
question_number: 1
question_label: "15.1"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0663-q01.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 702)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source page prints a stray '(a)' after the statement, with no matching part. Omitted as a typesetting artifact."
---

## Problem

Alice is thinking of a number between 1 and 1000. What is the least number of yes/no questions you could ask her and be guaranteed to discover what it is? (Alice always answers truthfully.)

## Hint

Each yes/no question splits the remaining candidates into two groups, so count how many candidates $q$ questions can distinguish.

## Solution

A sequence of $q$ yes/no answers has at most $2^q$ possible outcomes, and each of the 1000 candidate numbers must produce a different outcome, so $2^q \ge 1000$. Since $2^9 = 512 < 1000 \le 1024 = 2^{10}$, at least 10 questions are needed.

Ten questions suffice by binary search. Keep an interval of candidates, ask whether the number lies in the lower half (rounding so the two halves differ in size by at most one), and continue with the half that contains it. After 10 questions the interval has at most $\lceil 1000/2^{10} \rceil = 1$ candidate.

The least number of questions is therefore $\boxed{10}$.
