class CreateQueries < ActiveRecord::Migration[8.1]
  def change
    create_table :queries do |t|
      t.string :language
      t.string :code
      t.string :error
      t.string :info
      t.string :history

      t.timestamps
    end
  end
end
