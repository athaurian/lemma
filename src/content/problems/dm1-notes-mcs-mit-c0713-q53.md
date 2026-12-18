---
id: "dm1-notes-mcs-mit-c0713-q53"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 77
question_label: "Problem 15.77"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
  - "proof-methods"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 740 / book p. 732)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.77.

You want to choose a team of $m$ people for your startup company from a pool of $n$ applicants, and from these $m$ people you want to choose $k$ to be the team managers. You took a Math for Computer Science subject, so you know you can do this in

$$\binom{n}{m}\binom{m}{k}$$

ways. But your CFO, who went to Harvard Business School, comes up with the formula

$$\binom{n}{k}\binom{n-k}{m-k}.$$

Before doing the reasonable thing - dump on your CFO or Harvard Business School - you decide to check his answer against yours.

(a) Give a combinatorial proof that your CFO's formula agrees with yours.

(b) Verify this combinatorial proof by giving an algebraic proof of this same fact.

## Hint

In (a) choose the managers first, then the rest of the team. In (b) expand both sides into factorials.

## Solution

(a) Your formula first chooses the $m$ team members and then the $k$ managers among them. The CFO's formula first chooses the $k$ managers from all $n$ applicants, then chooses the remaining $m-k$ team members from the $n-k$ applicants who are not managers. Both procedures produce exactly the same objects, a team of $m$ with a designated set of $k$ managers, so the counts agree.

(b) Expand both:

$$\binom{n}{m}\binom{m}{k} = \frac{n!}{m!\,(n-m)!}\cdot\frac{m!}{k!\,(m-k)!} = \frac{n!}{k!\,(m-k)!\,(n-m)!},$$

and

$$\binom{n}{k}\binom{n-k}{m-k} = \frac{n!}{k!\,(n-k)!}\cdot\frac{(n-k)!}{(m-k)!\,(n-m)!} = \frac{n!}{k!\,(m-k)!\,(n-m)!}.$$

Both equal $\dfrac{n!}{k!\,(m-k)!\,(n-m)!}$, so the formulas are equal.
