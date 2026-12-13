---
id: "dm1-notes-mcs-mit-c0663-q16"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Problems (Cardinality Rules)"
paper_slug: "mcs-2018-ch15"
question_number: 16
question_label: "15.16"
points: null
language: "en"
topics:
  - "counting-rules"
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0663-q16.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 708)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Your class tutorial has 12 students, who are supposed to break up into 4 groups of 3 students each. Your Teaching Assistant (TA) has observed that the students waste too much time trying to form balanced groups, so he decided to pre-assign students to groups and email the group assignments to his students.

(a) Your TA has a list of the 12 students in front of him, so he divides the list into consecutive groups of 3. For example, if the list is ABCDEFGHIJKL, the TA would define a sequence of four groups to be $(\{A, B, C\}, \{D, E, F\}, \{G, H, I\}, \{J, K, L\})$. This way of forming groups defines a mapping from a list of twelve students to a sequence of four groups. This is a $k$-to-1 mapping for what $k$?

(b) A group assignment specifies which students are in the same group, but not any order in which the groups should be listed. If we map a sequence of 4 groups,
$$(\{A, B, C\}, \{D, E, F\}, \{G, H, I\}, \{J, K, L\}),$$
into a group assignment
$$\{\{A, B, C\}, \{D, E, F\}, \{G, H, I\}, \{J, K, L\}\},$$
this mapping is $j$-to-1 for what $j$?

(c) How many group assignments are possible?

(d) In how many ways can $3n$ students be broken up into $n$ groups of 3?

## Hint

(a) Each group of 3 can appear in any of $3!$ orders inside its consecutive block. (b) The four groups can be listed in any of $4!$ orders. (c) Divide the number of lists by the overcount factors. (d) Generalize (c).

## Solution

(a) Two lists map to the same sequence of groups exactly when each consecutive block of 3 contains the same three students in some order. Each of the 4 blocks has $3!$ orders, independently, so
$$k = (3!)^4 = 6^4 = \boxed{1296}.$$

(b) Two sequences of groups map to the same assignment exactly when they list the same four groups in a different order, so
$$j = 4! = \boxed{24}.$$

(c) The $12!$ lists map onto the group assignments with multiplicity $k \cdot j = (3!)^4 \cdot 4!$, so
$$\frac{12!}{(3!)^4 \cdot 4!} = \frac{479{,}001{,}600}{1296 \cdot 24} = \boxed{15{,}400}.$$

(d) Similarly, the $(3n)!$ lists of $3n$ students map onto the partitions into $n$ unordered groups of 3 with multiplicity $(3!)^n \cdot n!$, so the number is
$$\boxed{\frac{(3n)!}{(3!)^n \cdot n!}}.$$
