import { sql } from "kysely";
import { db } from "../database";

const searchQuery = "John";
const columns = ["firstname", "lastname"];
const columnRefs = columns.map((column) => sql.ref(`${column}`));
const coalescedColumns = columnRefs.map(
    (column) => sql`COALESCE(${column}::text, '')`
);
const combinedColumns = sql.join(
    coalescedColumns,
    sql` || ' ' || `
);
db.selectFrom('person')
    .$if(!!searchQuery, (eb) => 
        eb.where(sql`(${combinedColumns})`, 'ilike', `%${searchQuery}%`)
    )
    .selectAll('person')
    .execute()
    .then(console.log);
