'use client'
import { useCallback, useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { type User } from '@supabase/supabase-js'
import { Input } from "@heroui/input";
import { Button, ButtonGroup } from "@heroui/button";
import Avatar from './avatar'

// ...

export default function AccountForm({ user }: { user: User | null }) {
  const supabase = createClient()
  const [loading, setLoading] = useState(true)
  const [fullname, setFullname] = useState<string | null>(null)
  const [username, setUsername] = useState<string | null>(null)
  const [website, setWebsite] = useState<string | null>(null)
  const [avatar_url, setAvatarUrl] = useState<string | null>(null)

  const getProfile = useCallback(async () => {
    try {
      setLoading(true)

      const { data, error, status } = await supabase
        .from('profiles')
        .select(`full_name, username, website, avatar_url`)
        .eq('id', user?.id)
        .single()

      if (error && status !== 406) {
        console.log(error)
        throw error
      }

      if (data) {
        setFullname(data.full_name)
        setUsername(data.username)
        setWebsite(data.website)
        setAvatarUrl(data.avatar_url)
      }
    } catch (error) {
      alert('Error loading user data!')
    } finally {
      setLoading(false)
    }
  }, [user, supabase])

  useEffect(() => {
    getProfile()
  }, [user, getProfile])

  async function updateProfile({
    fullname,
    username,
    website,
    avatar_url,
  }: {
    username: string | null
    fullname: string | null
    website: string | null
    avatar_url: string | null
  }) {
    try {
      setLoading(true)

      const { error } = await supabase.from('profiles').upsert({
        id: user?.id as string,
        full_name: fullname,
        username,
        website,
        avatar_url,
        updated_at: new Date().toISOString(),
      })
      if (error) throw error
      alert('Profile updated!')
    } catch (error) {
      alert('Error updating the data!')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="form-widget flex grid grid-cols-1 gap-5 max-w-md mx-auto">

      <Avatar
        uid={user?.id ?? null}
        url={avatar_url}
        size={150}
        onUpload={(url) => {
          setAvatarUrl(url)
          updateProfile({ fullname, username, website, avatar_url: url })
        }}
      />

      {/* ... */}

      <div>
        <label htmlFor="email">Email</label>
        <Input
          id="email"
          type="text"
          value={user?.email}
          disabled
          placeholder='Ejemplo@gmail.com'
          className="max-w-md"
        />
      </div>
      <div>
        <label htmlFor="fullName">Full Name</label>
        <Input
          id="fullName"
          type="text"
          value={fullname || ''}
          onChange={(e) => setFullname(e.target.value)}
          placeholder='Ingresa tu Nombre Completo'
          className="max-w-md"
        />
      </div>
      <div>
        <label htmlFor="username">Username</label>
        <Input
          id="username"
          type="text"
          value={username || ''}
          onChange={(e) => setUsername(e.target.value)}
          placeholder='Ingresa tu Nombre de Usuario'
          className="max-w-md"
        />
      </div>
      <div>
        <label htmlFor="website">Website</label>
        <Input
          id="website"
          type="url"
          value={website || ''}
          onChange={(e) => setWebsite(e.target.value)}
          placeholder='website'
          className="max-w-md"
        />
      </div>


      <div
        className='flex justify-items-center grid grid-cols-2 md: grid-cols-1 gap-2 mt-10'
      >

        <div>
          <Button
            color='success'
            className="button primary block px-15"
            onClick={() => updateProfile({ fullname, username, website, avatar_url })}
            disabled={loading}
          >
            {loading ? 'Cargando ...' : 'Actualizar'}
          </Button>
        </div>

        <div>
          <form
            action="/auth/signout"
            method="post">
            <Button
              color='secondary'
              className="button block px-15"
              type="submit">
              Salir
            </Button>
          </form>

        </div>
      </div>
    </div>
  )
}