---
id: "dm1-notes-mcs-mit-c0713-q14"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 38
question_label: "Problem 15.38"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0713-q14.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 721 / book p. 713)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.38.

Below is a list of properties that a group of people might possess.

For each property, either give the minimum number of people that must be in a group to ensure that the property holds, or else indicate that the property need not hold even for arbitrarily large groups of people.

(Assume that every year has exactly 365 days; ignore leap years.)

(a) At least 2 people were born on the same day of the year (ignore year of birth).

(b) At least 2 people were born on January 1.

(c) At least 3 people were born on the same day of the week.

(d) At least 4 people were born in the same month.

(e) At least 2 people were born exactly one week apart.

## Hint

Apply the pigeonhole principle with the number of possible values as the number of holes: 365 days, 7 weekdays, 12 months. For the "need not hold" cases, exhibit arbitrarily large groups avoiding the property.

## Solution

(a) There are 365 possible days. With 365 people all birthdays could be distinct, but with 366 two must coincide. Minimum: $\boxed{366}$.

(b) Need not hold. Any number of people could all be born on days other than January 1, so no group size forces it. For example, a group whose members are all born on February 2 avoids the property for every size.

(c) There are 7 weekdays. With 14 people, 2 per weekday is possible, but with $2\cdot 7+1 = 15$ some weekday has 3. Minimum: $\boxed{15}$.

(d) There are 12 months. With 36 people, 3 per month is possible, but with $3\cdot 12+1 = 37$ some month has 4. Minimum: $\boxed{37}$.

(e) Need not hold. A group whose members are all born on the same date (say March 3) has no two birthdays exactly one week apart, for every group size.

The two "need not hold" answers come from explicit infinite families of counterexamples, so no finite group size guarantees the property.
