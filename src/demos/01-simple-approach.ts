import { db } from "../database";

const searchQuery = "John";

db.selectFrom('person')
    .$if(!!searchQuery, (eb) => 
        eb.where((eb) => 
            eb.or([
                eb('firstname', 'ilike', `%${searchQuery}%`),
                eb('lastname', 'ilike', `%${searchQuery}%`),
            ])
        )
    )
    .selectAll('person')
    .execute()
    .then(console.log);
