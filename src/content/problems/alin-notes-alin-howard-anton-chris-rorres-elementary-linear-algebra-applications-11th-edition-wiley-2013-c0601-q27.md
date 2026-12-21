---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q27"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.10 (Equilibrium Temperature Distributions)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-ex1010"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 626 / book p. 612)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "Figure Ex-4 is a data figure: a mesh diagram plus a 10x10 array of 100 random arrows. A TikZ redraw would only re-encode a hand transcription of random data, so the monochrome source crop is embedded to preserve the data exactly."
---

## Problem

The random walk illustrated in Figure Ex-4a can be described by six arrows
$$\leftarrow \downarrow \rightarrow \rightarrow \uparrow \rightarrow$$
that specify the directions of departure from the successive mesh points along the path. Figure Ex-4b is an array of 100 computer-generated, randomly oriented arrows arranged in a $10 \times 10$ array. Use these arrows to determine random walks to approximate the temperature $t_5$, as in Table 2. Proceed as follows:

1. Take the last two digits of your telephone number. Use the last digit to specify a row and the other to specify a column.
2. Go to the arrow in the array with that row and column number.
3. Using this arrow as a starting point, move through the array of arrows as you would read a book (left to right and top to bottom). Beginning at the point labeled $t_5$ in Figure Ex-4a and using this sequence of arrows to specify a sequence of directions, move from mesh point to mesh point until you reach a boundary mesh point. This completes your first random walk. Record the temperature at the boundary mesh point. (If you reach the end of the arrow array, continue with the arrow in the upper left corner.)
4. Return to the interior mesh point labeled $t_5$ and begin where you left off in the arrow array; generate your next random walk. Repeat this process until you have completed 10 random walks and have recorded 10 boundary temperatures.
5. Calculate the average of the 10 boundary temperatures recorded. (The exact value is $t_5 \approx .7491$.)

![Figure Ex-4: (a) the trapezoidal mesh with the interior point t5 and one six-arrow walk, (b) the 10x10 array of random arrows indexed by row 0-9 and column 0-9](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q27-fig1-fallback.png)

## Hint

Each walk is a sequence of moves on the nine-point mesh, with the directions read off the arrow array in reading order, starting at the cell your two digits select. A walk stops as soon as it hits a boundary mesh point, and the boundary temperature there is the recorded value.

## Solution

The mesh of Figure Ex-4a has nine interior points arranged in a $3 \times 3$ square, with boundary temperatures $2$ on the left, $0$ on the slanted right edge, and $1$ along the bottom. The point $t_5$ is the middle interior point. The printed example walk from $t_5$ follows $\leftarrow, \downarrow, \rightarrow, \rightarrow, \uparrow, \rightarrow$ and ends at the right boundary, where the temperature is $0$, so that walk records $0$.

To carry out the exercise:

1. Use your two digits as the starting cell: row $=$ last digit, column $=$ the other digit (both from $0$ to $9$).
2. Read the arrows in reading order (row $0$ left to right, then row $1$, and so on), wrapping from the bottom right back to the top left.
3. For each walk, start at $t_5$ and take one mesh step per arrow. Stop when you step onto a boundary point and record its temperature.
4. After 10 walks, average the 10 recorded values.

Because each interior temperature is the average of its four neighbors (the discrete mean-value property), the expected boundary temperature seen by a random walk is exactly $t_5$, and the average of $n$ independent walks converges to $t_5$ as $n$ grows (Theorem 10.10.3). With only 10 walks the average is a rough estimate: its typical error is a few tenths, which is consistent with the $1000$-walk value $.7550$ compared with the exact $.7491$ in Table 2. Different starting digits give different walks, so different readers legitimately obtain different averages.
