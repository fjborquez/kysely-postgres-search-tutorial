import { Generated } from "kysely";

export interface Database {
    person: PersonTable
}

export interface PersonTable {
    id: Generated<number>
    firstname: string
    lastname: string
}
