import { sql } from "kysely";
import { db } from "../database";

const columns = ['firstname', 'lastname'];
const columnRefs = columns.map((column) => sql.ref(`${column}`));
const coalescedColumns = columnRefs.map(
    (column) => sql`COALESCE(${column}::text, '')`
);
const combinedColumns = sql.join(
    coalescedColumns,
    sql` || ' ' || `
);

db.schema
    .createIndex('person_combined_index_gin')
    .on('person')
    .using('gin')
    .expression(sql`(${combinedColumns}) gin_trgm_ops`)
    .execute()
    .then(console.log);


