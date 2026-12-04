package seeders

import (
	"context"

	laravel "go.laravel.com"
	"go.laravel.com/db"
	"go.laravel.com/model"

	"app/models"
)

var All = []laravel.Seeder{
	{Name: "database", Run: database},
}

func database(ctx context.Context) error {
	for number, guest := range map[int64]string{101: "Budi", 102: "Siti", 1204: "Andi"} {
		_, _, err := model.FirstOrCreate[models.Room](ctx,
			db.Values{"number": number},
			db.Values{"guest": guest},
		)
		if err != nil {
			return err
		}
	}

	return nil
}
